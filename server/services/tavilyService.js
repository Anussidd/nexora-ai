const { tavily } = require("@tavily/core");

const tvly = tavily({
    apiKey: process.env.TAVILY_API_KEY
});

const searchWeb = async (query) => {
    try {

        console.log("QUERY:", query);
        console.log(typeof query);

        const response = await tvly.search(
            query,
            {
                topic: "general",
                searchDepth: "advanced",
                maxResults: 5,
                includeAnswer: true,
                includeRawContent: true
            }
        );
console.log("========== TAVILY RESPONSE ==========");
console.log(response);
console.log("=====================================");
        return response;

    } catch (error) {

        console.log("Tavily Error");
        console.log(error.response?.data || error.message);

        return null;
    }
};

module.exports = {
    searchWeb
};