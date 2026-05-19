const express = require("express");
const app = express();
const cors = require("cors");
const errorMiddleware = require("./middlewares/error");

const { SERVICE_URL, PORT, NODE_ENV, APP_NAME } = require("./utils/envConstants");
const { serverStatusTemplate } = require("./utils/serverStatusTemplate");

const corsOptions = {
  origin: true,
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
};

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && (origin.startsWith("http://localhost:") || origin.startsWith("http://127.0.0.1:"))) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  } else {
    res.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
  }
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, PATCH");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Access-Control-Allow-Credentials", "true");
  next();
});

app.use(cors(corsOptions));
app.use(express.json({ limit: "10000mb" }));
app.use(express.urlencoded({ limit: "10000mb", extended: true }));

const feedRoutes = require("./routes/feed");

app.get("/", (req, res) => {
  res.send(serverStatusTemplate(PORT, NODE_ENV, APP_NAME));
});

// Mount Feed routes
app.use(SERVICE_URL, feedRoutes);

// Error Middleware
app.use(errorMiddleware);

module.exports = app;
