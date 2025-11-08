const mongoose = require("mongoose");

const ReceiptSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: false,
  },
  items: [
    {
      productId: Number,
      title: String,
      price: Number,
      qty: Number,
    },
  ],
  total: Number,
  buyer: {
    name: String,
    email: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Receipt", ReceiptSchema);
