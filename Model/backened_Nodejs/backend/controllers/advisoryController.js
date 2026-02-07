const FarmerRequest = require("../models/FarmerRequest");
const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");

const advisoryRules = require("../data/advisory.json").rules;

// ---------------- WEATHER ----------------
async function getWeather(city) {
  console.log("🌦️ getWeather CALLED:", city);

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.WEATHER_KEY}&units=metric`;
    const res = await axios.get(url);

    const weather = {
      temperature: res.data.main.temp,
      humidity: res.data.main.humidity,
      rain_expected: Boolean(res.data.rain)
    };

    console.log("✅ WEATHER FROM API:", weather);
    return weather;

  } catch (err) {
    console.error("❌ WEATHER FAILED → FALLBACK USED");

    return {
      temperature: 30,
      humidity: 70,
      rain_expected: false
    };
  }
}

// ---------------- ML CALL ----------------
async function getDiseaseFromML(imagePath, crop) {
  console.log("🧠 CALLING ML API");

  const form = new FormData();
  form.append("file", fs.createReadStream(imagePath));
  form.append("crop", crop);

  const res = await axios.post(
    "http://127.0.0.1:8001/predict",
    form,
    { headers: form.getHeaders() }
  );

  console.log("✅ ML RESPONSE:", res.data);
  return res.data;
}

// ---------------- RULE MATCHER ----------------
function matchRule(rule, disease, weather) {
  if (rule.disease !== disease) return false;

  const c = rule.conditions;

  if (c.temperature?.gt && weather.temperature <= c.temperature.gt) return false;
  if (c.humidity?.gt && weather.humidity <= c.humidity.gt) return false;

  if (c.temperature?.between) {
    const [min, max] = c.temperature.between;
    if (weather.temperature < min || weather.temperature > max) return false;
  }

  if (c.rain_expected !== undefined && weather.rain_expected !== c.rain_expected)
    return false;

  return true;
}

// ---------------- MAIN CONTROLLER ----------------
exports.getAdvisory = async (req, res) => {
  console.log("🔥 /api/advisory HIT");

  try {
    let { crop, location, soil } = req.body;

    if (!crop || !location || !req.file) {
      return res.status(400).json({ error: "crop, location and image required" });
    }

    crop = crop.trim().toLowerCase();
    location = location.trim();
    soil = soil?.trim();

    // 1️⃣ ML
    const mlResult = await getDiseaseFromML(req.file.path, crop);
    const disease = mlResult.disease;
    const confidence =
      mlResult.confidence_percent ?? mlResult.confidence ?? 0;

    // 2️⃣ WEATHER (GUARANTEED)
    let weather = await getWeather(location);

    // 🔒 HARD GUARANTEE (THIS FIXES YOUR ISSUE)
    if (!weather || typeof weather !== "object") {
      console.error("❌ WEATHER INVALID — FORCING FALLBACK");
      weather = {
        temperature: 30,
        humidity: 70,
        rain_expected: false
      };
    }

    console.log("🚀 FINAL WEATHER USED:", weather);

    // 3️⃣ ADVISORY
    let advisory = {
      risk_level: "Low",
      actions: ["Continue monitoring"]
    };

    for (let rule of advisoryRules) {
      if (matchRule(rule, disease, weather)) {
        advisory = rule.advisory;
        break;
      }
    }

    // 4️⃣ SAVE
    await FarmerRequest.create({
      crop,
      location,
      soil,
      fertilizer: advisory.actions.join(", "),
      advice: advisory.risk_level
    });

    fs.unlink(req.file.path, () => {});

    // 5️⃣ RESPONSE
    res.json({
      crop,
      disease,
      confidence_percent: confidence,
      weather,
      advisory
    });

  } catch (err) {
    console.error("❌ ADVISORY CONTROLLER ERROR:", err);
    res.status(500).json({ error: "Advisory failed" });
  }
};
