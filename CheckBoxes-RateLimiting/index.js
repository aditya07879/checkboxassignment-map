import http from "node:http"
import path from "node:path"


import express from "express"
import { Server } from "socket.io"
import {publisher, subscriber, redis} from "./redis-connection.js"
import { channel } from "node:diagnostics_channel"

const  Checkbox_Count =  1000*10 + 10;
const CHECKBOX_STATE_KEY = 'checkbox-state4'

const state = {
    checkboxes : new Array(Checkbox_Count).fill(false),
}

const rateLimiting = new Map();



async function main() {
    const PORT  = process.env.PORT || 3000;
    
    const app = express();
    const server = http.createServer(app);

    const io = new Server();
    io.attach(server)

    await subscriber.subscribe("internal-server:checkboxChange");
    subscriber.on("message", (channel, message) => {
        if(channel === "internal-server:checkboxChange"){
            const {index, checked} = JSON.parse(message);
            state.checkboxes[index] = checked;
            io.emit('server:checkboxChange', {index,checked})
        }
    })


    io.on('connection',  (socket) => {
        console.log('Socket connectd', {id: socket.id});
        socket.on("client:checkboxChange", async (data) => {
            // io.emit("server:checkboxChange", data);
            // state.checkboxes[data.index] = data.checked;
            const lastOperationTime = rateLimiting.get(socket.id)
            if(lastOperationTime){
                const timeElapse = Date.now() - lastOperationTime;
                if(timeElapse < 4*1000){
                    socket.emit('server:error', {error: 'Please wait'})
                    return;
                }
            }
            rateLimiting.set(socket.id, Date.now())

            const existingState = await redis.get(CHECKBOX_STATE_KEY);
            if(existingState){
                const remoteData = JSON.parse(existingState)
                remoteData[data.index] = data.checked;
                await redis.set(CHECKBOX_STATE_KEY, JSON.stringify(remoteData))
            }else{
                await redis.set(CHECKBOX_STATE_KEY,JSON.stringify(new Array(Checkbox_Count).fill(false) ))
            }
            await publisher.publish("internal-server:checkboxChange", JSON.stringify(data))
        })
        
    })


    


    app.use(express.static(path.resolve("./public")));
    

    app.get('/health' , (req,res) => {
       return  res.json({healthy: true});
    })

    app.get('/checkboxes', async (req,res) => {
        const existingState = await redis.get(CHECKBOX_STATE_KEY);
        if(existingState){
            const remoteData = JSON.parse(existingState)
            return res.json({checkboxes: remoteData})
        }
       return  res.json({checkboxes: new Array(Checkbox_Count).fill(false) })
    })

    server.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    })
}

main();