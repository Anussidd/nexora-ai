const mongoose = require("mongoose");

const pdfSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    fileName: {
        type: String,
        required: true
    },

    chunks: [
        {
            type: String
        }
    ]

}, {

    timestamps: true

});

module.exports = mongoose.model("PDF", pdfSchema);