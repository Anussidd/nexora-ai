const axios = require("axios");
const { getCoordinates } = require("./geocodingService");

const getWeatherContext = async (message) => {

    try {

        // =========================
        // EXTRACT LOCATION
        // =========================

        let city = message
            .replace(/\?/g, "")
            .replace(/what\s+is/gi, "")
            .replace(/tell\s+me/gi, "")
            .replace(/give\s+me/gi, "")
            .replace(/weather/gi, "")
            .replace(/today/gi, "")
            .replace(/tomorrow/gi, "")
            .replace(/current/gi, "")
            .replace(/temperature/gi, "")
            .replace(/forecast/gi, "")
            .replace(/\bin\b/gi, "")
            .replace(/\bthe\b/gi, "")
            .replace(/\s+/g, " ")
            .trim();

        console.log("========== WEATHER LOCATION ==========");
        console.log("Original:", message);
        console.log("Extracted city:", city);
        console.log("======================================");

        if (!city) {
            return "";
        }

        // =========================
        // GEOCODING
        // =========================

        const location = await getCoordinates(city);

        console.log("========== GEOCODING ==========");
        console.log("Location:", location);
        console.log("===============================");

        if (!location) {
            console.log("Could not find location:", city);
            return "";
        }

        // =========================
        // WEATHER API
        // =========================

        const weather = await axios.get(
            "https://api.open-meteo.com/v1/forecast",
            {
                params: {
                    latitude: location.latitude,
                    longitude: location.longitude,

                    current: [
                        "temperature_2m",
                        "relative_humidity_2m",
                        "wind_speed_10m",
                        "weather_code"
                    ].join(","),

                    timezone: "auto"
                },

                timeout: 10000
            }
        );

        const current = weather.data.current;

        if (!current) {
            console.log("No current weather data received.");
            return "";
        }

        // =========================
        // BUILD CONTEXT
        // =========================

        const weatherContext = `
LIVE WEATHER

City: ${location.name}
Country: ${location.country}

Temperature: ${current.temperature_2m}°C
Humidity: ${current.relative_humidity_2m}%
Wind Speed: ${current.wind_speed_10m} km/h
Weather Code: ${current.weather_code}

Use ONLY this weather data.
Do NOT say you don't have live weather.
`;

        console.log("========== WEATHER DATA ==========");
        console.log(weatherContext);
        console.log("==================================");

        return weatherContext;

    } catch (err) {

        console.log("========== WEATHER ERROR ==========");
        console.log("Message:", err.message);
        console.log("Status:", err.response?.status);
        console.log("Data:", err.response?.data);
        console.log("===================================");

        return "";
    }
};

module.exports = {
    getWeatherContext
};