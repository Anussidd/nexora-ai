import { useEffect, useRef, useState } from "react";
import { sendMessage, stopGeneration } from "../services/chatService";
import MessageBubble from "../components/MessageBubble";
import ChatInput from "../components/ChatInput";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
    createChat,
    getChats,
    deleteChat,
    updateChatTitle,
} from "../services/chatHistoryService";

import { getMessages } from "../services/messageService";

const Chat = () => {

    const [messages, setMessages] = useState([]);
    const [chats, setChats] = useState([]);
    const [selectedChat, setSelectedChat] = useState(null);

    const [input, setInput] = useState("");

    const [loading, setLoading] = useState(false);
    const [isStreaming, setIsStreaming] = useState(false);

    const [sidebarOpen, setSidebarOpen] = useState(false);

    const messagesEndRef = useRef(null);

    // ================= SEND MESSAGE =================

    const handleSend = async () => {

        if (!selectedChat) {
            alert("Please create a conversation first.");
            return;
        }

        if (!input.trim()) return;

        const currentMessage = input;

        setInput("");

        setMessages(prev => [
            ...prev,
            {
                sender: "user",
                text: currentMessage
            },
            {
                sender: "ai",
                text: ""
            }
        ]);

        setLoading(true);
        setIsStreaming(true);

        let aiReply = "";

        try {

            await sendMessage(
                currentMessage,
                selectedChat._id,
                (chunk) => {

                    aiReply += chunk;

                    setMessages(prev => {

                        const updated = [...prev];

                        updated[updated.length - 1] = {
                            ...updated[updated.length - 1],
                            text: aiReply
                        };

                        return updated;

                    });

                }
            );

            if (selectedChat.title === "New Chat") {

                const newTitle =
                    currentMessage.length > 35
                        ? currentMessage.substring(0, 35) + "..."
                        : currentMessage;

                await updateChatTitle(
                    selectedChat._id,
                    newTitle
                );

                const updatedChats = chats.map(chat =>
                    chat._id === selectedChat._id
                        ? { ...chat, title: newTitle }
                        : chat
                );

                setChats(updatedChats);

                setSelectedChat({
                    ...selectedChat,
                    title: newTitle
                });

            }

        } catch (error) {

            if (error.name === "AbortError") {
                console.log("Generation stopped.");
                return;
            }

            console.log(error);

        } finally {

            setLoading(false);
            setIsStreaming(false);

        }

    };

    // ================= LOAD CHATS =================

    useEffect(() => {

        const fetchChats = async () => {

            try {

                const data = await getChats();

                setChats(data);

                if (data.length) {
                    setSelectedChat(data[0]);
                }

            } catch (error) {

                console.log(error);

            }

        };

        fetchChats();

    }, []);

    // ================= LOAD MESSAGES =================

    useEffect(() => {

        if (!selectedChat) return;

        const fetchMessages = async () => {

            try {

                const data = await getMessages(
                    selectedChat._id
                );

                setMessages(data);

            } catch (error) {

                console.log(error);

            }

        };

        fetchMessages();

    }, [selectedChat]);

    // ================= AUTO SCROLL =================

    useEffect(() => {

        messagesEndRef.current?.scrollIntoView({
            behavior: isStreaming ? "auto" : "smooth"
        });

    }, [messages]);

    // ================= BODY SCROLL =================

    useEffect(() => {

        document.body.style.overflow = sidebarOpen
            ? "hidden"
            : "auto";

        return () => {
            document.body.style.overflow = "auto";
        };

    }, [sidebarOpen]);

    // ================= NEW CHAT =================

    const handleNewChat = async () => {

        try {

            const newChat = await createChat();

            setChats(prev => [
                newChat,
                ...prev
            ]);

            setSelectedChat(newChat);
            setMessages([]);

            // Close mobile sidebar
            setSidebarOpen(false);

        } catch (error) {

            console.log(error);

        }

    };

    // ================= DELETE CHAT =================

    const handleDeleteChat = async (chatId) => {

        try {

            await deleteChat(chatId);

            const updatedChats = chats.filter(
                chat => chat._id !== chatId
            );

            setChats(updatedChats);

            if (selectedChat?._id === chatId) {

                setSelectedChat(null);
                setMessages([]);

            }

        } catch (error) {

            console.log(error);

        }

    };

    // ================= RENAME CHAT =================

    const handleRenameChat = async (chatId, newTitle) => {

        if (!newTitle.trim()) return;

        try {

            await updateChatTitle(
                chatId,
                newTitle
            );

            const updatedChats = chats.map(chat =>
                chat._id === chatId
                    ? {
                        ...chat,
                        title: newTitle
                    }
                    : chat
            );

            setChats(updatedChats);

            if (selectedChat?._id === chatId) {

                setSelectedChat({
                    ...selectedChat,
                    title: newTitle
                });

            }

        } catch (error) {

            console.log(error);

        }

    };

    // ================= RETURN =================

    return (
        <div className="h-screen w-full overflow-hidden bg-gradient-to-b from-zinc-950 via-zinc-950 to-black flex">

            {/* ================= SIDEBAR ================= */}

            <Sidebar
                chats={chats}
                selectedChat={selectedChat}
                setSelectedChat={setSelectedChat}
                onNewChat={handleNewChat}
                onDeleteChat={handleDeleteChat}
                onRenameChat={handleRenameChat}
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
            />

            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 xl:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* ================= MAIN AREA ================= */}

            <div className="flex-1 min-w-0 flex flex-col overflow-hidden">

                {/* Mobile Header */}

                <div className="xl:hidden h-16 shrink-0 flex items-center justify-between px-4 border-b border-zinc-800/80 bg-zinc-950/95 backdrop-blur-xl">

                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-zinc-300 hover:text-white hover:bg-zinc-800 transition"
                    >
                        <i className="ri-menu-line text-xl"></i>
                    </button>

                    <div className="flex items-center gap-2">

                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
                            <i className="ri-robot-2-line text-black text-lg"></i>
                        </div>

                        <span className="text-white font-semibold">
                            Nexora
                        </span>

                    </div>

                    <div className="w-10" />

                </div>

                {/* Desktop Navbar */}

                <div className="hidden lg:block shrink-0">
                    <Navbar selectedChat={selectedChat} />
                </div>

                {/* ================= MESSAGES ================= */}

                <main className="flex-1 min-w-0 overflow-y-auto px-3 sm:px-5 lg:px-6 xl:px-8 py-4 sm:py-6 lg:py-8">

                    <div
                        className="
        w-full
        max-w-7xl
        mx-auto
        space-y-6
        sm:space-y-8
    "
                    >

                        {/* ================= EMPTY STATE ================= */}

                        {messages.length === 0 && !loading && (
                            <>
                                <div className="
                                min-h-[55vh]
                                flex
                                flex-col
                                items-center
                                justify-center
                                text-center
                                px-4
                            ">

                                    <div className="
                                    w-16
                                    h-16
                                    sm:w-20
                                    sm:h-20
                                    rounded-2xl
                                    sm:rounded-3xl
                                    bg-gradient-to-br
                                    from-cyan-500
                                    to-blue-600
                                    flex
                                    items-center
                                    justify-center
                                    text-3xl
                                    sm:text-4xl
                                    text-black
                                    shadow-xl
                                    shadow-cyan-500/20
                                ">
                                        <i className="ri-robot-2-line"></i>
                                    </div>

                                    <h1 className="
                                    text-3xl
                                    sm:text-4xl
                                    lg:text-5xl
                                    font-bold
                                    text-white
                                    mt-6
                                    sm:mt-8
                                ">
                                        Nexora AI
                                    </h1>

                                    <p className="
                                    text-zinc-400
                                    mt-3
                                    sm:mt-4
                                    text-base
                                    sm:text-lg
                                ">
                                        How can I help you today?
                                    </p>

                                    <p className="
                                    text-zinc-500
                                    mt-2
                                    text-sm
                                    sm:text-base
                                ">
                                        Ask anything. Build anything. Learn everything.
                                    </p>

                                </div>

                                {/* ================= SUGGESTIONS ================= */}

                                <div className="
                                grid
                                grid-cols-1
                                sm:grid-cols-2
                                gap-3
                                sm:gap-4
                                w-full
                                max-w-3xl
                                mx-auto
                                px-1
                                sm:px-0
                                pb-8
                            ">

                                    <button
                                        onClick={() =>
                                            setInput("Build a MERN Authentication System")
                                        }
                                        className="
                                        bg-zinc-900/80
                                        border
                                        border-zinc-800
                                        hover:border-cyan-500/40
                                        hover:bg-zinc-800
                                        p-4
                                        sm:p-5
                                        rounded-2xl
                                        text-left
                                        transition
                                    "
                                    >
                                        <span className="text-xl">💻</span>

                                        <h3 className="text-white mt-3 font-semibold">
                                            Build a MERN App
                                        </h3>

                                        <p className="text-zinc-500 text-sm mt-1">
                                            Build your next application
                                        </p>
                                    </button>

                                    <button
                                        onClick={() =>
                                            setInput("Teach me React from beginner to advanced")
                                        }
                                        className="
                                        bg-zinc-900/80
                                        border
                                        border-zinc-800
                                        hover:border-cyan-500/40
                                        hover:bg-zinc-800
                                        p-4
                                        sm:p-5
                                        rounded-2xl
                                        text-left
                                        transition
                                    "
                                    >
                                        <span className="text-xl">⚛️</span>

                                        <h3 className="text-white mt-3 font-semibold">
                                            Learn React
                                        </h3>

                                        <p className="text-zinc-500 text-sm mt-1">
                                            Learn step by step
                                        </p>
                                    </button>

                                    <button
                                        onClick={() =>
                                            setInput("Debug my JavaScript code")
                                        }
                                        className="
                                        bg-zinc-900/80
                                        border
                                        border-zinc-800
                                        hover:border-cyan-500/40
                                        hover:bg-zinc-800
                                        p-4
                                        sm:p-5
                                        rounded-2xl
                                        text-left
                                        transition
                                    "
                                    >
                                        <span className="text-xl">🐛</span>

                                        <h3 className="text-white mt-3 font-semibold">
                                            Debug my Code
                                        </h3>

                                        <p className="text-zinc-500 text-sm mt-1">
                                            Find and fix problems
                                        </p>
                                    </button>

                                    <button
                                        onClick={() =>
                                            setInput("Give me modern UI inspiration")
                                        }
                                        className="
                                        bg-zinc-900/80
                                        border
                                        border-zinc-800
                                        hover:border-cyan-500/40
                                        hover:bg-zinc-800
                                        p-4
                                        sm:p-5
                                        rounded-2xl
                                        text-left
                                        transition
                                    "
                                    >
                                        <span className="text-xl">🎨</span>

                                        <h3 className="text-white mt-3 font-semibold">
                                            UI Design
                                        </h3>

                                        <p className="text-zinc-500 text-sm mt-1">
                                            Get modern design ideas
                                        </p>
                                    </button>

                                </div>
                            </>
                        )}

                        {/* ================= MESSAGES ================= */}

                        <div className="space-y-5 sm:space-y-7">

                            {messages.map((message, index) => (
                                <MessageBubble
                                    key={index}
                                    message={message}
                                    isStreaming={
                                        isStreaming &&
                                        index === messages.length - 1 &&
                                        message.sender === "ai"
                                    }
                                />
                            ))}

                        </div>

                        {/* ================= LOADING ================= */}

                        {loading && (
                            <div className="flex justify-start px-1  mt-5">

                                <div className="
                                flex
                                items-center
                                gap-3
                                bg-zinc-900
                                border
                                border-zinc-800
                                text-white
                                rounded-2xl
                                px-4
                                py-3
                                shadow-lg
                            ">

                                    <div className="
                                    w-8
                                    h-8
                                    rounded-full
                                    bg-gradient-to-br
                                    from-cyan-400
                                    to-blue-500
                                    flex
                                    items-center
                                    justify-center
                                    text-xs
                                    font-bold
                                    text-black
                                ">
                                        N
                                    </div>

                                    <div className="flex items-center gap-1">

                                        <span className="w-2 h-2 bg-white rounded-full animate-bounce" />

                                        <span
                                            className="w-2 h-2 bg-white rounded-full animate-bounce"
                                            style={{ animationDelay: "0.15s" }}
                                        />

                                        <span
                                            className="w-2 h-2 bg-white rounded-full animate-bounce"
                                            style={{ animationDelay: "0.3s" }}
                                        />

                                    </div>

                                </div>

                            </div>
                        )}

                        <div ref={messagesEndRef} />

                    </div>

                </main>

                {/* ================= INPUT ================= */}

                <ChatInput
                    input={input}
                    setInput={setInput}
                    handleSend={handleSend}
                    isStreaming={isStreaming}
                    stopGeneration={stopGeneration}
                />

            </div>
        </div>
    );
};

export default Chat;