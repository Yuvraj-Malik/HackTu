console.log("🔥 SERVER.JS LOADED");
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const axios = require("axios");

const advisoryRoutes = require("./routes/advisoryRoutes");

const app = express();
app.use(cors());
app.use(express.json());

// ROUTES
app.use("/api/advisory", advisoryRoutes);

// DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB Error:", err.message));

// HEALTH CHECK
app.get("/", (req, res) => {
  res.send("Backend running");
});

// 🔥 WEATHER DEBUG ROUTE (FINAL)
app.get("/test-weather", async (req, res) => {
  try {
    const city = "Delhi";
    const key = process.env.WEATHER_KEY;

    console.log("🔑 WEATHER KEY:", key);

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}&units=metric`;
    console.log("🌐 CALLING:", url);

    const response = await axios.get(url);

    console.log("✅ WEATHER DATA RECEIVED");

    res.json({
      city,
      temperature: response.data.main.temp,
      humidity: response.data.main.humidity,
      raw: response.data
    });
  } catch (err) {
    console.error("❌ WEATHER API FAILED");
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: "Weather API failed" });
  }
});

app.listen(5001, () => {
  console.log("Server started on port 5000");
});
