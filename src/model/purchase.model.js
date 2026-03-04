const mongoose = require("mongoose");

const purchaseSchema = new mongoose.Schema({
    userName: String,
    productName: String,
    quantity: Number,
});

module.exports = mongoose.model("purchase",purchaseSchema);