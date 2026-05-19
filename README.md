# Coaching Feed Application 🚀

Welcome to the **Coaching Feed Application**, a real-time feed publishing and broadcasting system designed to connect coaches and clients with instant updates. 

The application is split into two main layers:
1. **Backend API (`realtime-coaching-api`)**: A robust, ultra-fast Express gateway featuring MongoDB persistence, a Redis caching tier, and real-time event broadcasting via Socket.IO.
2. **Frontend client (`realtime-coaching-frontend`)**: A modern, high-performance Next.js application built with React and TailwindCSS that establishes persistent WebSockets to render feeds in real-time.

---

## 🛠️ Tech Stack & Architecture

### Backend (`realtime-coaching-api`)
* **Core**: Node.js & Express.js
* **Database**: MongoDB (via Mongoose ODM)
* **Caching**: Redis (TTL caching layer for ultra-fast wall reads)
* **Real-time Event Gateway**: Socket.IO
* **Logging & Styling**: Chalk
* **Validations**: Joi

### Frontend (`realtime-coaching-frontend`)
* **Framework**: Next.js (App Router)
* **View Library**: React 19
* **Styling**: TailwindCSS 4 & PostCSS
* **WebSocket Client**: Socket.IO-Client
* **Notifications**: React Hot Toast

---

## 📋 Prerequisites

Before running the application locally, make sure you have the following installed:
* **Node.js** (v18.x or higher)
* **npm** (v9.x or higher)
* **MongoDB** (Local instance running or a MongoDB Atlas cloud URI)
* **Redis** (Local instance running on `localhost:6379`)

---

## 🚀 Getting Started (How to Run)

Follow these steps to set up and run both the backend and the frontend on your local machine.

### Step 1: Clone and Navigate
Open your terminal in the project root directory (`SYNCUP-Assignment`).

---

### 🟢 Running the Backend API (`realtime-coaching-api`)

1. **Navigate to the backend directory**:
   ```bash
   cd realtime-coaching-api
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the `realtime-coaching-api` directory by copying the example template:
   ```bash
   cp .env.example .env
   ```
   Open the newly created `.env` file and make sure the values align with your environment:
   ```env
   # App Config
   APP_NAME=coaching-feed-api
   PORT=8000
   NODE_ENV=development

   # Database (Local or Atlas URI)
   DB_LOCAL_URI=mongodb://localhost:27017/coaching-feed
   DB_NAME=coaching-feed

   # Base URLs
   SERVER_URL=http://localhost:8000
   CLIENT_URL=http://localhost:5173
   SERVICE_URL=/api/coaching-feed/v1
   ```

4. **Ensure Services are Running**:
   * Make sure your local **MongoDB** service is active.
   * Make sure your local **Redis** server is running:
     ```bash
     redis-server
     ```

5. **Start the Backend Server**:
   * **Development Mode** (with automatic nodemon hot-reload):
     ```bash
     npm run dev
     ```
   * **Production Mode**:
     ```bash
     npm run prod
     ```

   *The API will start listening on port `8000`. You can verify it by opening `http://localhost:8000` in your browser to see the glowing green, real-time System Status dashboard!*

---

### 🔵 Running the Frontend Client (`realtime-coaching-frontend`)

1. **Navigate to the frontend directory**:
   * From the root directory:
     ```bash
     cd realtime-coaching-frontend
     ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env.local` file in the `realtime-coaching-frontend` directory:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000/api/coaching-feed/v1
   NEXT_PUBLIC_SOCKET_URL=http://localhost:8000
   ```

4. **Start the Frontend Application**:
   * **Development Mode**:
     ```bash
     npm run dev
     ```
   * **Build & Start Production Mode**:
     ```bash
     npm run build
     npm run start
     ```

   *The Next.js development server will start on `http://localhost:3000` (or `http://localhost:3001` if port 3000 is occupied). Open this URL in your web browser to interact with the coaching feed dashboard!*

---

## 📡 API Endpoints Reference

Once the backend is running, the following endpoints are active:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/` | Renders the HTML API Server Status landing page |
| **GET** | `/api/coaching-feed/v1/feeds` | Retrieves all coaching feeds (cached in Redis with 60s TTL) |
| **POST** | `/api/coaching-feed/v1/feed` | Persists a new coaching feed to MongoDB, clears Redis cache, and broadcasts to all WebSocket clients |

---

## 🛠️ Troubleshooting

* **Redis Cache Errors**: If you encounter errors relating to `redis`, ensure the Redis server is started and running on `127.0.0.1:6379`.
* **CORS Block**: If your frontend is unable to reach the API, verify that the `CLIENT_URL` inside the backend `.env` matches your Next.js address (e.g. `http://localhost:3000` or `http://localhost:3001`).
