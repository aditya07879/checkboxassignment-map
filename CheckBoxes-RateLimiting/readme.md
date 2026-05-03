# ☑️ 100K Checkboxes with Redis Rate Limiting

A real-time collaborative 100,000 checkbox web app where users can toggle checkboxes — powered by **Redis** for rate limiting and state persistence, and **WebSockets** for live sync across all connected clients.

---

## 🚀 Features

- 🟩 **100,000 interactive checkboxes** rendered efficiently in the browser
- ⚡ **Real-time sync** — checkbox state updates instantly for all connected users via WebSockets
- 🛡️ **Redis-based rate limiting** — prevents abuse by throttling rapid toggle requests per client
- 💾 **Persistent state** — checkbox states are stored in Redis so they survive server restarts
- 🐳 **Docker Compose** — one command to spin up the full stack (app + Redis)

---

## 🧱 Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Web Framework | Express.js |
| Real-time | WebSockets (ws) |
| Cache / Rate Limit | Redis |
| Containerization | Docker + Docker Compose |
| Package Manager | pnpm |

---

## 📁 Project Structure

```
CheckBoxes-RateLimiting/
├── public/                  # Static frontend assets
├── index.js                 # Main server entry point
├── redis-connection.js      # Redis client setup & helpers
├── docker-compose.yml       # Docker services (app + Redis)
├── package.json
├── pnpm-lock.yaml
└── .gitignore
```

---

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [pnpm](https://pnpm.io/) (`npm install -g pnpm`)
- [Docker](https://www.docker.com/) & Docker Compose

---

### 🐳 Run with Docker (Recommended)

```bash
git clone https://github.com/your-username/CheckBoxes-RateLimiting.git
cd CheckBoxes-RateLimiting
docker-compose up --build
```

App will be available at: **http://localhost:3000**

---

### 🖥️ Run Locally (Without Docker)

1. Make sure Redis is running locally on port `6379`

2. Install dependencies:
```bash
pnpm install
```

3. Start the server:
```bash
node index.js
```

4. Open **http://localhost:3000** in your browser

---

## 🛡️ Rate Limiting Logic

Each client is rate-limited using Redis with a sliding window strategy:

- Max **X toggle requests** allowed per client per second/window
- Excess requests are rejected with a `429 Too Many Requests` response
- Client IP (or session ID) is used as the Redis key

This prevents any single user from spamming toggles and degrading performance for others.

---

## 🔄 Real-time Sync Flow

```
Client toggles checkbox
        ↓
Server receives toggle event via WebSocket
        ↓
Rate limit check via Redis
        ↓ (if allowed)
State updated in Redis
        ↓
Broadcast updated state to ALL connected clients
        ↓
All browsers reflect the change instantly
```

---

## 🌐 Environment Variables

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | Server port |
| `REDIS_URL` | `redis://localhost:6379` | Redis connection URL |
| `RATE_LIMIT_MAX` | `10` | Max requests per window |
| `RATE_LIMIT_WINDOW` | `1000` | Window size in ms |

---

## 📦 Docker Compose Services

```yaml
services:
  app:    # Node.js server
  redis:  # Redis instance
```

---

## 🔮 Future Improvements

- [ ] User authentication & named sessions
- [ ] Per-user checkbox ownership tracking
- [ ] Analytics dashboard (most toggled checkboxes)
- [ ] Horizontal scaling with Redis Pub/Sub

---

> ⚠️ I didn't implement auth because my midterm.