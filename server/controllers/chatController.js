// const openRouter = require("../config/openrouter");
// const tavily = require("../config/tavily");
// const cricket = require("../config/cricket");
const { classifyIntent } = require("../services/intentService");
const { buildPrompt } = require("../services/promptService");
const { streamAIResponse } = require("../services/aiService");
const { buildContext } = require("../services/contextService");
const Chat = require("../models/Chat");
const Message = require("../models/Message");

// ================= CHAT =================

const chatController = async (req, res) => {
    try {

        // =========================
        // Request
        // =========================
        const { message, chatId } = req.body;

        if (!message || !chatId) {
            return res.status(400).json({
                success: false,
                message: "Message and Chat ID are required"
            });
        }
        const chat = await Chat.findOne({
            _id: chatId,
            user: req.user.id
        });

        if (!chat) {
            return res.status(404).json({
                success: false,
                message: "Chat not found"
            });
        }

        // =========================
        // Intent Detection
        // =========================
        const intent = classifyIntent(message);

        const { context } = await buildContext(intent.tags, message);
        console.log("================================");
        console.log("User:", message);
        console.log("================================");
        console.log("User:", message);
        console.log("Primary:", intent.primary);
        console.log("Tags:", intent.tags);
        console.log("================================");
        console.log("News:", context.news ? "YES" : "NO");
        console.log("Cricket:", context.cricket ? "YES" : "NO");
        console.log("================================");

        // =========================
        // Save User Message
        // =========================
        await Message.create({
            chat: chatId,
            sender: "user",
            text: message
        });

        // =========================
        // Chat History
        // =========================
        const previousMessages = await Message.find({
            chat: chatId
        })
            .sort({ createdAt: 1 })
            .limit(20);

        // =========================
        // Prompt
        // =========================
        const systemPrompt = buildPrompt(context);

        //         console.log("========== SYSTEM PROMPT ==========");
        // console.log(systemPrompt);
        // console.log("===================================");


        const messages = [
            {
                role: "system",
                content: systemPrompt
            }
        ];

        previousMessages.forEach((msg) => {
            messages.push({
                role: msg.sender === "user" ? "user" : "assistant",
                content: msg.text
            });
        });

        // messages.push({
        //     role: "user",
        //     content: message
        // });

        // =========================
        // Stream Response
        // =========================
        res.setHeader("Content-Type", "text/plain; charset=utf-8");
        res.setHeader("Transfer-Encoding", "chunked");

        await streamAIResponse({
            messages,
            res,
            chatId,
            Message
        });

    } catch (error) {

        console.log("========== ERROR ==========");
        console.log(error.response?.status);
        console.log(error.response?.data);
        console.log(error.message);
        console.log(error.stack);
        console.log("===========================");

        if (!res.headersSent) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }

        res.end();
    }
};

// ================= CREATE CHAT =================

const createChat = async (req, res) => {
    try {

        const chat = await Chat.create({
            user: req.user.id,
            title: "New Chat"
        });

        res.status(201).json({
            success: true,
            chat
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

// ================= GET CHATS =================

const getChats = async (req, res) => {
    try {

        const chats = await Chat.find({
            user: req.user.id
        }).sort({ updatedAt: -1 });

        res.json({
            success: true,
            chats
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

// ================= UPDATE TITLE =================

const updateChatTitle = async (req, res) => {

    try {

        const { chatId, title } = req.body;

        const chat = await Chat.findOne({
            _id: chatId,
            user: req.user.id
        });

        if (!chat) {
            return res.status(404).json({
                success: false,
                message: "Chat not found"
            });
        }

        chat.title = title;

        await chat.save();

        res.json({
            success: true,
            chat
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ================= DELETE CHAT =================

const deleteChat = async (req, res) => {

    try {

        const { chatId } = req.params;

        await Chat.findOneAndDelete({
            _id: chatId,
            user: req.user.id
        });

        await Message.deleteMany({
            chat: chatId
        });

        res.json({
            success: true
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    chatController,
    createChat,
    getChats,
    updateChatTitle,
    deleteChat
};