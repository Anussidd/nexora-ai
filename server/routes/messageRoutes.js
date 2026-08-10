const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {

    saveMessage,
    getMessages

} = require("../controllers/messageController");

router.post("/messages", authMiddleware, saveMessage);

router.get("/messages/:chatId", authMiddleware, getMessages);

module.exports = router;