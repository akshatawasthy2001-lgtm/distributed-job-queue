# 🚀 Distributed Job Queue System

A production-ready distributed background job processing system built using **Node.js, BullMQ, Redis, and Docker**.

This system demonstrates scalable job processing with retries, exponential backoff, dead-letter queue handling, and real-time monitoring using Bull Board.

---

## 📌 Overview

Modern backend systems require asynchronous background processing for tasks such as:

- Email sending
- Payment processing
- Report generation
- Data transformations
- Video/image processing

This project implements a **distributed job queue architecture** to handle such workloads reliably and at scale.

---

## 🏗️ Architecture

Client → Express API → Redis (Queue) → Worker(s)  
                                    ↘ Dead Letter Queue  
Admin Dashboard → Bull Board  

### Components:

- **API Server**
  - Accepts job requests via REST API
  - Pushes jobs to Redis queue
  - Configures retries and backoff strategy

- **Redis**
  - Acts as message broker
  - Stores job state (waiting, active, completed, failed)

- **Worker**
  - Processes jobs concurrently
  - Handles retries
  - Moves permanently failed jobs to Dead Letter Queue

- **Dead Letter Queue**
  - Stores failed jobs after max retry attempts
  - Prevents infinite retry loops

- **Bull Board Dashboard**
  - Monitor job states in real-time
  - View failures, retries, and processing status

---

## ⚙️ Features

- ✅ Distributed job processing
- ✅ Configurable concurrency
- ✅ Retry mechanism (5 attempts)
- ✅ Exponential backoff strategy
- ✅ Dead Letter Queue (DLQ)
- ✅ Real-time monitoring dashboard
- ✅ Graceful job handling
- ✅ Docker-based Redis setup

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- BullMQ
- Redis
- Docker
- Bull Board

---

## 🚀 Getting Started

### 1️⃣ Install Dependencies

```bash
npm install
```

### 2️⃣ Start Redis (via Docker)

```bash
docker run -d -p 6379:6379 --name redis redis
```

### 3️⃣ Start API Server

```bash
npm start
```

### 4️⃣ Start Worker

```bash
npm run worker
```

---

## 📬 API Endpoints

### Add Job

**POST** `/add-job`

Example Request Body:

```json
{
  "type": "emailJob",
  "payload": {
    "email": "user@example.com",
    "message": "Hello from distributed queue"
  },
  "priority": 1,
  "delay": 0
}
```

---

## 📊 Monitoring Dashboard

Access:

```
http://localhost:5000/admin/queues
```

You can monitor:

- Waiting jobs
- Active jobs
- Completed jobs
- Failed jobs
- Dead letter queue jobs

---

## 🔁 Retry Strategy

- Maximum Attempts: 5
- Backoff: Exponential
- Initial Delay: 2 seconds

Failed jobs after max retries are automatically moved to the **Dead Letter Queue**.

---

## 📈 Scalability

This system is horizontally scalable:

- Multiple worker instances can run simultaneously.
- Workers can be deployed on different machines.
- Redis acts as centralized job broker.

---

## 🧠 Design Considerations

- Prevent infinite retry loops
- Separate failure handling (DLQ)
- Monitor system health via dashboard
- Maintain stateless API server
- Ensure job idempotency capability

---

## 🔮 Future Improvements

- Docker Compose for full containerized deployment
- Rate limiting for API
- Structured logging (Winston / Pino)
- Health check endpoint
- Metrics export (Prometheus)
- Cloud deployment (AWS / GCP)

---

## 👨‍💻 Author

Akshat Awasthy  
Backend & Distributed Systems Enthusiast  

---

## ⭐ Why This Project?

This project demonstrates understanding of:

- Distributed systems fundamentals
- Message queues
- Failure handling strategies
- Production-level backend architecture
- Observability and monitoring
