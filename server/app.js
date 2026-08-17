const express = require("express");
const cors = require("cors"); 
const app = express();

app.use(cors()); 
app.use(express.json());

const authRoutes = require("./routes/authRoutes");
const profileRoutes = require("./routes/profileRoutes");
const chatRoutes = require("./routes/chatRoutes");
const messageRoutes = require("./routes/messageRoutes");

app.use("/api/auth", authRoutes);
app.use("/api", profileRoutes);
app.use("/api", chatRoutes);
app.use("/api", messageRoutes);
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Nexora AI Backend is running 🚀"
    });
});


module.exports = app;