const Message = require("../models/Message");

const saveMessage = async (req, res) => {

    try {

        const { chat, sender, text } = req.body;

        const message = await Message.create({

            chat,
            sender,
            text

        });

        res.status(201).json({

            success: true,
            message

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,
            message: "Unable to save message"

        });

    }

};

const getMessages = async (req, res) => {

    try {

        const { chatId } = req.params;

        const messages = await Message.find({

            chat: chatId

        }).sort({

            createdAt: 1

        });

        res.status(200).json({

            success: true,
            messages

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,
            message: "Unable to fetch messages"

        });

    }

};

module.exports = {

    saveMessage,
    getMessages

};