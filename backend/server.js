
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

const PORT = process.env.PORT || 5000;
const API_KEY = process.env.WEATHER_API_KEY;

// Backend test route
app.get("/", (req, res) => {
    res.send("Weather App Backend is running!");
});

// Weather API route
app.get("/api/weather", async (req, res) => {

    try {
        const city = req.query.city;

        if (!city || !city.trim()) {
            return res.status(400).json({
                message: "Please enter a city name"
            });
        }

        if (!API_KEY) {
            return res.status(500).json({
                message: "Weather API key is missing"
            });
        }

        const apiUrl =
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city.trim())}&units=metric&appid=${API_KEY}`;

        const response = await fetch(apiUrl);
        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json({
                message: data.message || "Unable to fetch weather"
            });
        }

        res.json(data);

    } catch (error) {

        console.error("Weather API Error:", error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
