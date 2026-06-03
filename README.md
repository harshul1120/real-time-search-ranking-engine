# 🚀 Real-Time Search Ranking Engine

A real-time search ranking engine built using **Next.js, Apache Kafka, Redis, PostgreSQL, and Docker**.

The system tracks user click events, processes them asynchronously through Kafka, updates ranking scores in PostgreSQL, and caches results in Redis for ultra-fast search responses.

---

## ✨ Features

* 🔍 Real-time search result ranking
* ⚡ Event-driven architecture using Kafka
* 📈 Dynamic score recalculation based on click frequency and recency
* 🚀 Redis caching for low-latency searches
* 🐳 Fully containerized infrastructure using Docker Compose
* 📊 Live leaderboard showing top-ranked results
* 📝 Event console for monitoring click activity

---

## 🏗️ Architecture

```text
User Click
    │
    ▼
Next.js API (/api/track-click)
    │
    ▼
Kafka Producer
    │
    ▼
click-events Topic
    │
    ▼
Kafka Consumer
    │
    ▼
PostgreSQL
(Update click count & ranking score)
    │
    ▼
Redis Cache
(Update cached rankings)
    │
    ▼
Search API (/api/search)
    │
    ▼
Frontend UI
```

---

## 🛠 Tech Stack

| Technology     | Purpose                   |
| -------------- | ------------------------- |
| Next.js 16     | Frontend + API Routes     |
| TypeScript     | Type Safety               |
| Apache Kafka   | Event Streaming           |
| KafkaJS        | Kafka Client              |
| PostgreSQL 15  | Persistent Storage        |
| Redis          | Search Result Caching     |
| Docker Compose | Infrastructure Management |
| Tailwind CSS   | UI Styling                |

---

## 📂 Project Structure

```text
search-ranking-app/
│
├── app/
│   ├── api/
│   │   ├── search/
│   │   ├── track-click/
│   │   └── rankings/
│   │
│   ├── search/
│   │   └── page.tsx
│   │
│   ├── analytics/
│   │   └── page.tsx
│   │
│   ├── layout.tsx
│   └── globals.css
│
├── lib/
│   ├── consumer.ts
│   ├── kafka.ts
│   ├── postgres.ts
│   └── redis.ts
│
├── docker-compose.yml
├── package.json
└── README.md
```

---

## ⚙️ Ranking Formula

The ranking score is calculated using:

```text
score = click_count × (1 / (days_since_last_click + 1))
```

### Why?

* More clicks increase relevance.
* Recent clicks are weighted higher.
* Old content gradually loses influence.

Example:

| Clicks | Days Since Click | Score |
| ------ | ---------------- | ----- |
| 10     | 0                | 10.0  |
| 10     | 5                | 1.67  |
| 20     | 1                | 10.0  |

This helps maintain fresh and relevant rankings.

---

## 🚀 Getting Started

### Prerequisites

* Docker Desktop
* Node.js 18+
* Git

---

### 1. Clone Repository

```bash
git clone https://github.com/<your-username>/real-time-search-ranking-engine.git

cd real-time-search-ranking-engine
```

---

### 2. Create Environment File

Create:

```text
search-ranking-app/.env.local
```

Add:

```env
POSTGRES_USER=postgres
POSTGRES_PASSWORD=password
POSTGRES_DB=searchdb

DATABASE_URL=postgresql://postgres:password@localhost:5432/searchdb

REDIS_URL=redis://localhost:6379

KAFKA_BROKER=localhost:9092
```

---

### 3. Start Infrastructure

```bash
docker compose up -d
```

This starts:

* PostgreSQL
* Redis
* Kafka
* Zookeeper

Verify:

```bash
docker ps
```

---

### 4. Install Dependencies

```bash
cd search-ranking-app

npm install
```

---

### 5. Run Next.js Application

```bash
npm run dev
```

Application:

```text
http://localhost:3000/search
```

---

### 6. Run Kafka Consumer

Open another terminal:

```bash
cd search-ranking-app

npm run consumer
```

Expected:

```text
Redis connected
Kafka consumer running
```

---

## 🔄 Event Flow

### Search Request

```text
Frontend
    │
    ▼
/api/search
    │
    ├── Redis Hit → Return Results
    │
    └── Redis Miss
            │
            ▼
        PostgreSQL
            │
            ▼
       Cache Results
```

### Click Tracking

```text
User Click
    │
    ▼
/api/track-click
    │
    ▼
Kafka Topic
    │
    ▼
Consumer
    │
    ▼
PostgreSQL
    │
    ▼
Redis Cache
```

---

## 📸 Demo

### Search Page

* Search queries
* Ranked results
* Live leaderboard
* Event monitoring console

Add screenshots here after deployment.

```text
docs/images/search-page.png
docs/images/leaderboard.png
```

---

## 💡 Why Kafka?

Updating PostgreSQL directly for every click becomes a bottleneck under heavy traffic.

Kafka provides:

* High-throughput event ingestion
* Loose coupling between services
* Reliable event processing
* Horizontal scalability
* Fault tolerance

The API responds instantly while ranking updates happen asynchronously.

---

## 🎯 Learning Outcomes

This project demonstrates:

* Event-driven system design
* Message queues and stream processing
* Real-time ranking algorithms
* Database optimization
* Redis caching strategies
* Docker-based deployment
* Full-stack TypeScript development

