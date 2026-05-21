# Real-Time Order Tracking Dashboard

Event-driven real-time order tracking dashboard with Kafka event streaming and WebSocket updates.

## Architecture

```
Producer (Node.js)
      |
Kafka Topic (orders)
      |
Kafka Consumer (Node.js)
      |
WebSocket Server
      |
React Frontend
```

## Tech Stack

- Node.js
- Kafka
- KafkaJS
- WebSockets (`ws`)
- React
- Docker
- Docker Compose

---

## Features

- Event-driven architecture
- Kafka producer and consumer workflow
- Real-time UI updates using WebSockets
- React dashboard for live order tracking
- Docker-based Kafka local setup
- Simulated upstream order events

---

## Project Structure

```
realtime-order-tracker/

backend/
├── kafka.js
├── producer.js
├── consumer.js
├── websocket.js
└── package.json

frontend/
├── src/
│   ├── App.jsx
│   └── components/
└── package.json

docker-compose.yml
README.md
```

---

## Prerequisites

Install:

- Node.js (v18+ recommended)
- Docker Desktop
- Git

Verify installation:

```bash
node -v
npm -v
docker --version
docker compose version
```

---

## Local Setup

### 1. Clone repository

```bash
git clone https://github.com/vish-git/realtime-order-tracker.git
```

```bash
cd realtime-order-tracker
```

---

### 2. Start Kafka

Run Docker:

```bash
docker compose up
```

Verify containers:

```bash
docker ps
```

Expected:

```
kafka
zookeeper
```

Wait until Kafka fully starts.

---

### 3. Backend setup

Move to backend:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

---

### 4. Start Kafka Consumer + WebSocket

Open terminal:

```bash
node consumer.js
```

Expected:

```
Consumer connected
WebSocket server started
```

---

### 5. Start Producer

Open another terminal:

```bash
cd backend
```

```bash
node producer.js
```

Expected:

```
Produced:
{
 orderId: 123,
 status: "SHIPPED"
}
```

Producer simulates upstream order events.

---

### 6. Frontend setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start React:

```bash
npm run dev
```

Expected:

```
Local:
http://localhost:5173/
```

Open browser:

```
http://localhost:5173
```

---

## Demo Instructions

### End-to-End Event Flow

1. Producer generates order event

Example:

```json
{
 "orderId": 1001,
 "status": "PLACED",
 "userId": "123"
}
```

2. Event published to Kafka

```
orders topic
```

3. Kafka Consumer receives event

```
Received ORDER_CREATED
```

4. Consumer pushes event through WebSocket

```
ws://localhost:8080
```

5. React dashboard updates instantly

Expected UI:

```
------------------------------------
Order ID     Status       Time
------------------------------------
1001         PLACED      10:30
1002         SHIPPED     10:31
1003         DELIVERED   10:32
------------------------------------
```

No page refresh required.

---

## Terminal Layout

Terminal 1:

```bash
docker compose up
```

Terminal 2:

```bash
node consumer.js
```

Terminal 3:

```bash
node producer.js
```

Terminal 4:

```bash
npm run dev
```

---

## Learning Objectives

This project demonstrates:

- Event-driven architecture
- Kafka producers
- Kafka consumers
- Consumer groups
- WebSocket communication
- Real-time React updates
- Docker local infrastructure
- Distributed systems fundamentals

---

## Future Improvements

- Redis Pub/Sub
- Authentication (JWT)
- GraphQL subscriptions
- Multiple Kafka partitions
- Dead Letter Queue (DLQ)
- Kubernetes deployment
- Monitoring (Prometheus + Grafana)
- Redis connection registry

---

## Author

Built for learning distributed systems, Kafka streaming, and real-time application architecture.
