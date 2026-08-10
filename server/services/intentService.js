const classifyIntent = (message = "") => {
    const text = message.toLowerCase().trim();

    const tags = [];

    // =========================
    // WEATHER
    // =========================

    const weatherKeywords = [
        "weather",
        "temperature",
        "forecast",
        "rain",
        "raining",
        "rainy",
        "snow",
        "snowing",
        "hot",
        "cold",
        "humidity",
        "wind",
        "windy",
        "climate"
    ];

    if (weatherKeywords.some(keyword => text.includes(keyword))) {
        tags.push("WEATHER");
    }

    // =========================
    // CRICKET
    // =========================

    const cricketKeywords = [
        "cricket",
        "babar",
        "kohli",
        "rohit",
        "shaheen",
        "afridi",
        "wicket",
        "wickets",
        "innings",
        "run rate",
        "runs",
        "odi",
        "t20",
        "test match",
        "psl",
        "ipl",
        "pakistan vs",
        "india vs",
        "circket teams",
        "all nations"
    ];

    if (cricketKeywords.some(keyword => text.includes(keyword))) {
        tags.push("CRICKET");
    }

    // =========================
    // NEWS
    // =========================

    const newsKeywords = [
        "news",
        "latest news",
        "breaking news",
        "latest",
        "today's news",
        "current news",
        "what happened today",
        "headlines",
        "update",
        "updates"
    ];

    if (newsKeywords.some(keyword => text.includes(keyword))) {
        tags.push("NEWS");
    }

    // =========================
    // CRYPTO
    // =========================

    const cryptoKeywords = [
        "crypto",
        "cryptocurrency",
        "bitcoin",
        "btc",
        "ethereum",
        "eth",
        "solana",
        "sol",
        "dogecoin",
        "doge",
        "usdt",
        "blockchain"
    ];

    if (cryptoKeywords.some(keyword => text.includes(keyword))) {
        tags.push("CRYPTO");
    }

    // =========================
    // STOCK
    // =========================

    const stockKeywords = [
        "stock",
        "stocks",
        "share price",
        "shares",
        "nasdaq",
        "dow jones",
        "s&p 500",
        "market price",
        "stock market",
        "psx",
        "kse",
        "shares price"
    ];

    if (stockKeywords.some(keyword => text.includes(keyword))) {
        tags.push("STOCK");
    }

    // =========================
    // PROGRAMMING
    // =========================

    const programmingKeywords = [
        "code",
        "coding",
        "programming",
        "program",
        "javascript",
        "typescript",
        "react",
        "reactjs",
        "node",
        "nodejs",
        "express",
        "mongodb",
        "mongoose",
        "mern",
        "html",
        "css",
        "tailwind",
        "bootstrap",
        "python",
        "php",
        "mysql",
        "sql",
        "api",
        "backend",
        "frontend",
        "full stack",
        "fullstack",
        "website",
        "web development",
        "developer",
        "debug",
        "bug",
        "error",
        "function",
        "component",
        "authentication",
        "login page",
        "register page"
    ];

    if (programmingKeywords.some(keyword => text.includes(keyword))) {
        tags.push("PROGRAMMING");
    }

    // =========================
    // PRIMARY INTENT
    // =========================

    let primary = "GENERAL";

    /*
        Priority matters for messages such as:

        "latest cricket news"

        This should become:

        primary = NEWS
        tags = ["NEWS", "CRICKET"]
    */

    if (tags.includes("NEWS")) {
        primary = "NEWS";
    } else if (tags.includes("WEATHER")) {
        primary = "WEATHER";
    } else if (tags.includes("CRICKET")) {
        primary = "CRICKET";
    } else if (tags.includes("STOCK")) {
        primary = "STOCK";
    } else if (tags.includes("CRYPTO")) {
        primary = "CRYPTO";
    } else if (tags.includes("PROGRAMMING")) {
        primary = "PROGRAMMING";
    }

    return {
        primary,
        tags
    };
};

module.exports = {
    classifyIntent
};