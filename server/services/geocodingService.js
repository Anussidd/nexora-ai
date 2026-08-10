const axios = require("axios");

const getCoordinates = async (city) => {
    try {
        const response = await axios.get(
            "https://geocoding-api.open-meteo.com/v1/search",
            {
                params: {
                    name: city,
                    count: 1,
                    language: "en",
                    format: "json"
                }
            }
        );

        if (!response.data.results?.length) {
            return null;
        }

        return response.data.results[0];

    } catch (err) {
        console.log("Geocoding Error:", err.message);
        return null;
    }
};

module.exports = {
    getCoordinates
};