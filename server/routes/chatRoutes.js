const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    chatController,
    createChat,
    getChats,
    
    updateChatTitle,
    deleteChat
} = require("../controllers/chatController");

router.post("/chat", authMiddleware, chatController);

router.post("/chats", authMiddleware, createChat);

router.get("/chats", authMiddleware, getChats);

router.put("/chats/title", authMiddleware, updateChatTitle);

router.delete("/chats/:chatId", authMiddleware, deleteChat);

module.exports = router;