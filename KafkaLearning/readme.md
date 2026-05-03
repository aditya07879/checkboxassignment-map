# 🗺️ Map with Kafka Learning

A real-time interactive map application built to explore **Apache Kafka** as a message broker — location/event data flows through Kafka topics and is rendered live on a map in the browser.

---

## 🚀 Features

- 🗺️ **Interactive real-time map** — visualizes live location or event data on the frontend
- 📨 **Kafka-powered messaging** — events are produced and consumed through Kafka topics
- ⚡ **Async event streaming** — decoupled producer/consumer architecture for high throughput
- 🔁 **Live updates** — map refreshes in real-time as new Kafka messages arrive
- 📦 **Node.js Kafka client** — lightweight integration using `kafkajs`

---

## 🧱 Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Web Framework | Express.js |
| Message Broker | Apache Kafka |
| Kafka Client | KafkaJS |
| Frontend Map | Leaflet.js / Map API |
| Package Manager | pnpm |

---

## 📁 Project Structure

```
KafkaLearning/
├── public/                  # Frontend map UI (HTML, CSS, JS)
├── index.js                 # Server entry point — Kafka consumer + Express
├── package.json
├── pnpm-lock.yaml
└── .gitignore
```

---

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [pnpm](https://pnpm.io/) (`npm install -g pnpm`)
- A running **Kafka** broker (local or via Docker)

---

### 🐳 Start Kafka with Docker (Quick Setup)

```bash
docker run -d --name kafka \
  -p 9092:9092 \
  -e KAFKA_ADVERTISED_LISTENERS=PLAINTEXT://localhost:9092 \
  -e KAFKA_ZOOKEEPER_CONNECT=zookeeper:2181 \
  confluentinc/cp-kafka:latest
```

Or use a `docker-compose.yml` with Zookeeper + Kafka for a cleaner setup.

---

### 🖥️ Run Locally

1. Install dependencies:
```bash
pnpm install
```

2. Start the server:
```bash
node index.js
```

3. Open **http://localhost:3000** in your browser

---

## 🔄 Architecture & Data Flow

```
Producer (Event Source / Simulator)
        ↓  publishes to Kafka topic
  Kafka Broker (Topic: map-events)
        ↓  consumed by
  Node.js Consumer (index.js)
        ↓  pushes via WebSocket / SSE
  Browser Map UI
        ↓
  Live markers rendered on map
```

---

## 📨 Kafka Topics

| Topic | Description |
|---|---|
| `map-events` | Location/event data points pushed to the map |
| `map-alerts` | (Optional) Alert events for specific coordinates |

---

## 🌐 Environment Variables

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | Server port |
| `KAFKA_BROKER` | `localhost:9092` | Kafka broker address |
| `KAFKA_TOPIC` | `map-events` | Topic to consume from |
| `KAFKA_GROUP_ID` | `map-consumer-group` | Consumer group ID |

---

## 🧪 Producing Test Events

You can manually produce test messages using the Kafka CLI:

```bash
kafka-console-producer --broker-list localhost:9092 --topic map-events
```

Then type a JSON payload:

```json
{"lat": 28.6139, "lng": 77.2090, "label": "New Delhi Event"}
```

The map will update in real-time! 🗺️

---

## 📚 What I Learned

- Setting up a Kafka broker and creating topics
- Writing producers and consumers with **KafkaJS** in Node.js
- Consumer group mechanics and partition offsets
- Streaming real-time data from Kafka into a live web UI
- Decoupled event-driven architecture patterns

---

## 🔮 Future Improvements

- [ ] Multiple Kafka topics for different event categories
- [ ] Kafka Streams for data aggregation before rendering
- [ ] Persistent event history with a database sink
- [ ] Replay past events from a given offset
- [ ] Kafka UI dashboard (e.g., Kafka-UI or Conduktor)

---

> ⚠️ I didn't implement auth because my midterm.