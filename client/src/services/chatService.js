let controller = null;

export const sendMessage = async (
    message,
    chatId,
    onChunk
) => {

    const token = localStorage.getItem("token");

    if (!token) {
        throw new Error("Authentication token missing");
    }

    controller = new AbortController();

    const response = await fetch(
    `${import.meta.env.VITE_API_URL}/chat`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },

            signal: controller.signal,

            body: JSON.stringify({
                message,
                chatId
            })
        }
    );

    if (!response.ok) {

        let errorMessage = "Failed to send message.";

        try {
            const errorData = await response.json();

            errorMessage =
                errorData.message ||
                errorMessage;

        } catch {
            // Server may have returned a streaming error
        }

        throw new Error(errorMessage);
    }

    if (!response.body) {
        throw new Error("Server did not return a response stream.");
    }

    const reader = response.body.getReader();

    const decoder = new TextDecoder();

    try {

        while (true) {

            const { done, value } =
                await reader.read();

            if (done) break;

            const chunk =
                decoder.decode(value, {
                    stream: true
                });

            if (chunk) {
                onChunk(chunk);
            }
        }

        const finalChunk =
            decoder.decode();

        if (finalChunk) {
            onChunk(finalChunk);
        }

    } finally {

        reader.releaseLock();
        controller = null;

    }
};

export const stopGeneration = () => {

    if (controller) {

        controller.abort();

        controller = null;

    }

};