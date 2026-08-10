const ChatInput = ({
    input,
    setInput,
    handleSend,
    isStreaming,
    stopGeneration
}) => {
    return (
    <footer className=" bg-zinc-950/90 backdrop-blur-xl p-3">

        <div className="max-w-6xl mx-auto">

            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    handleSend();
                }}
                className="flex items-end gap-4 bg-zinc-900 border border-zinc-800 rounded-3xl px-5 py-4 shadow-2xl shadow-black/30"
            >

                {/* Attachment */}

                <button
                    type="button"
                    className="text-zinc-500 hover:text-cyan-400 transition text-2xl"
                >
                    <i className="ri-attachment-2"></i>
                </button>

                {/* Input */}

                <textarea
                    placeholder="Message Nexora AI..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    rows={1}
                    spellCheck={false}
                    className="
                        flex-1
                        resize-none
                        bg-transparent
                        outline-none
                        text-white
                        placeholder:text-zinc-500
                        text-lg
                        max-h-40
                        overflow-y-auto
                    "
                    onKeyDown={(e) => {

                        if (e.key === "Enter" && !e.shiftKey) {

                            e.preventDefault();

                            handleSend();

                        }

                    }}
                />

                {/* Emoji */}

                <button
                    type="button"
                    className="text-zinc-500 hover:text-yellow-400 transition text-2xl"
                >
                    <i className="ri-emotion-line"></i>
                </button>

                {/* Send / Stop */}

                <button
                    type="button"
                    onClick={isStreaming ? stopGeneration : handleSend}
                    className={`
                        w-14
                        h-14
                        rounded-2xl
                        flex
                        items-center
                        justify-center
                        transition
                        duration-300
                        ${
                            isStreaming
                                ? "bg-red-500 hover:bg-red-400 text-white"
                                : "bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-105 text-black"
                        }
                    `}
                >

                    {isStreaming ? (

                        <i className="ri-stop-fill text-xl"></i>

                    ) : (

                        <i className="ri-arrow-up-line text-2xl"></i>

                    )}

                </button>

            </form>

            <p className="text-center text-zinc-500 text-sm mt-1">

                Nexora AI can make mistakes. Verify important information.

            </p>

        </div>

    </footer>
);
};

export default ChatInput;