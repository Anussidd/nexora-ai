const openRouter = require("../config/openrouter");

const streamAIResponse = async ({
    messages,
    res,
    chatId,
    Message
}) => {

    let aiReply = "";
    let streamBuffer = "";
    let parseBuffer = "";
    let responseEnded = false;

    try {

        const response = await openRouter.post(
            "/chat/completions",
            {
                model: "deepseek-v4-flash",
                stream: true,
                messages
            },
            {
                responseType: "stream"
            }
        );

        response.data.on("data", (chunk) => {

            parseBuffer += chunk.toString();

            const lines = parseBuffer.split("\n");

            // Keep incomplete line
            parseBuffer = lines.pop();

            for (const line of lines) {

                if (!line.startsWith("data:")) continue;

                const json = line.replace("data:", "").trim();

                if (json === "[DONE]") {
                    continue;
                }

                try {

                    const parsed = JSON.parse(json);

                    const content =
                        parsed.choices?.[0]?.delta?.content || "";

                    if (!content) continue;

                    aiReply += content;

                    streamBuffer += content;

                    // Send chunks to frontend
                    if (streamBuffer.length >= 5) {
    res.write(streamBuffer);
    streamBuffer = "";
}

                } catch (error) {

                    // Ignore incomplete JSON
                    continue;

                }

            }

        });

        response.data.on("end", async () => {

            if (responseEnded) return;

            responseEnded = true;

            // Send remaining text
            if (streamBuffer.length > 0) {

                res.write(streamBuffer);

                streamBuffer = "";

            }

            // Save AI response ONLY ONCE
            try {

                await Message.create({
                    chat: chatId,
                    sender: "ai",
                    text: aiReply
                });

                console.log("AI message saved successfully.");

            } catch (error) {

                console.log(
                    "Message Save Error:",
                    error.message
                );

            }

            res.end();

        });

        response.data.on("error", (error) => {

            console.log(
                "Streaming Error:",
                error.message
            );

            if (!responseEnded) {

                responseEnded = true;

                res.end();

            }

        });

    } catch (error) {

        console.log(
            "========== OPENROUTER ERROR =========="
        );

        console.log(
            "Status:",
            error.response?.status
        );

        console.log(
            "Data:",
            error.response?.data
        );

        console.log(
            "======================================"
        );

        throw error;

    }

};

module.exports = {
    streamAIResponse
};