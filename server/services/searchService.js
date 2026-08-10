const { search } = require("duck-duck-scrape");

const searchWeb = async (query) => {
    try {

        const result = await search(query);

        return result.results.slice(0, 5);

    } catch (error) {

        console.log(error);

        return [];

    }
};

module.exports = {
    searchWeb
};