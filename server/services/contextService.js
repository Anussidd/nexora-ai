const { searchWeb } = require("./tavilyService");
const { getCricketContext } = require("./cricketService");
const { getWeatherContext } = require("./weatherService");
const buildContext = async (tags, message) => {

    let webContext = "";
    let cricketContext = "";
    let weatherContext = "";
    try {

        // =========================
        // NEWS
        // =========================
        if (tags.includes("NEWS")) {

            const search = await searchWeb(message);

            if (search?.results?.length) {

                webContext = search.results
                    .map((result, index) => `
ARTICLE ${index + 1}

TITLE:
${result.title}

URL:
${result.url}

CONTENT:
${result.content}
`)
                    .join("\n\n========================\n\n");

            }

        }

        // =========================
        // CRICKET
        // =========================
        if (tags.includes("CRICKET")) {

            cricketContext = await getCricketContext(message);

        }
        // =========================
        // WEATHER
        // =========================

        if (tags.includes("WEATHER")) {

            weatherContext = await getWeatherContext(message);

        }

    } catch (err) {

        console.log("Context Error:", err.message);

    }
console.log("========== CONTEXT ==========");
console.log("News:", webContext ? "YES" : "NO");
console.log("Cricket:", cricketContext ? "YES" : "NO");
console.log("Weather:", weatherContext ? "YES" : "NO");
console.log(weatherContext);
console.log("=============================");
    return {

        context: {

            news: webContext,

            cricket: cricketContext,

            weather: weatherContext,

            crypto: "",

            stock: ""

        }

    };

};

module.exports = {
    buildContext
};