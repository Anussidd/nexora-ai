const cricket = require("../config/cricket");

const getCricketContext = async (message) => {
    try {

        const response = await cricket.get("/currentMatches");

        const matches = response.data.data || [];

        let filteredMatches = matches.filter(match =>
            match.name.toLowerCase().includes(message.toLowerCase()) ||
            message.toLowerCase().includes(match.teams?.[0]?.toLowerCase() || "") ||
            message.toLowerCase().includes(match.teams?.[1]?.toLowerCase() || "")
        );

        if (filteredMatches.length === 0) {

            filteredMatches = matches.filter(match =>
                match.matchStarted && !match.matchEnded
            );

        }

        return filteredMatches.map(match => {

            const scoreText = (match.score || [])
                .map(score =>
                    `${score.inning}: ${score.r}/${score.w} (${score.o} overs)`
                )
                .join("\n");

            return `
Match:
${match.name}

Status:
${match.status}

Venue:
${match.venue}

Date:
${match.date}

Scores:
${scoreText}
`;

        }).join("\n----------------------\n");

    } catch (err) {

        console.log("CRICKET API ERROR");
        console.log(err.response?.data || err.message);

        return "";

    }
};

module.exports = {
    getCricketContext
};