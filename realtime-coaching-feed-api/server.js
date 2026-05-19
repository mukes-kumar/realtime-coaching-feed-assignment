const http = require("http");
const { Server } = require("socket.io");
const app = require("./app");
const connectDatabase = require("./db/database");
const { chalk, consoleHighlighted } = require("./utils/chalk");
const { MESSAGES } = require("./utils/appConstants");
const { PORT, NODE_ENV } = require("./utils/envConstants");

// Connect to database and then start server 
connectDatabase();

// Create HTTP server wrapping Express app
const server = http.createServer(app);

// Initialize Socket.IO with robust parameters
const io = new Server(server, {
  cors: {
    origin: [
      "http://localhost:3000",
      "http://localhost:3001",
      "http://localhost:5173",
      "http://127.0.0.1:3000",
      "http://127.0.0.1:3001",
      "http://127.0.0.1:5173"
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true,
  },
  pingTimeout: 60000,
  pingInterval: 25000,
});

// Attach io to Express app instance so controllers can access it
app.set("io", io);

// WebSocket event handling
io.on("connection", (socket) => {
  consoleHighlighted.success(`[Socket] New client connected: ${socket.id}`);

  // Prevent duplicate events / test communication
  socket.on("ping_server", (data) => {
    socket.emit("pong_client", { time: Date.now(), received: data });
  });

  socket.on("disconnect", (reason) => {
    console.log(`[Socket] Client disconnected: ${socket.id} (Reason: ${reason})`);
  });
});

server.listen(PORT, async () => {
  console.log(
    `${MESSAGES.PORT_LISTEN}${chalk.yellow(`${PORT} in ${NODE_ENV}`)}`
  );
});

// Handle Unhandled Promise rejections
process.on("unhandledRejection", (error) => {
  console.log(`${chalk.bgRed.white("Error: ")} ${error.message}`);
  console.log("Shutting down the server due to unhandled rejection error");
  server.close(() => {
    process.exit(1);
  });
});

// Handle Uncaught exceptions
process.on("uncaughtException", (error) => {
  console.log(`${chalk.bgRed.white("Error: ")} ${error.message}`);
  console.log("Shutting down the server due to uncaught rejection error");
  server.close(() => {
    process.exit(1);
  });
});
