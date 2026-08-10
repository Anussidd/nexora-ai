const express = require("express");
const cors = require("cors"); 
const app = express();

app.use(cors()); 
app.use(express.json());

const authRoutes = require("./routes/authRoutes");
const profileRoutes = require("./routes/profileRoutes");
const chatRoutes = require("./routes/chatRoutes");
const messageRoutes = require("./routes/messageRoutes");
// const pdfRoutes = require("./routes/pdfRoutes");

app.use("/api/auth", authRoutes);
app.use("/api", profileRoutes);
app.use("/api", chatRoutes);
app.use("/api", messageRoutes);
// app.use("/api/pdf", pdfRoutes);
module.exports = app;