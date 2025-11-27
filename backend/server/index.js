// server/index.js
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const connectDB = require('./config/db')

// env
const PORT = process.env.PORT || 5000;
const MONGO_URL = process.env.MONGO_URL;

const app = express();

// Connect DB
connectDB();

app.use(cors({
  origin: "http://localhost:8080",
  methods: ["GET", "POST"],
}));

app.use(express.json());

// Use Routes
app.use("/api", require('./routes/enquiryRoutes'));

app.listen(PORT, () => {
  console.log(`✅ API server running at http://localhost:${PORT}`);
});
