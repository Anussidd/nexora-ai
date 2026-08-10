const { tavily } = require("@tavily/core");

const client = tavily({
    apiKey: process.env.TAVILY_API_KEY
});

const searchWeb = async (query) => {

    const result = await client.search(query, {
        searchDepth: "advanced",
        maxResults: 5
    });

    return result;

};

module.exports = {
    searchWeb
};