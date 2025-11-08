const express = require("express");
const router = express.Router();
const auth = require("../middleware/AuthMiddleware");
const Receipt = require("../models/receipt.model");

router.post("/", auth, async (req, res) => {
  try {
    const items =
      req.body.items && req.body.items.length
        ? req.body.items
        : req.user.cart || [];
    if (!items.length)
      return res.status(400).json({ message: "Cart is empty" });
    const total = items.reduce((s, i) => s + i.price * i.qty, 0);
    const receipt = new Receipt({
      user: req.user._id,
      items,
      total,
      buyer: { id: req.user._id, name: req.user.name, email: req.user.email },
    });
    await receipt.save();

    req.user.cart = [];
    await req.user.save();

    res.json({
      receipt,
      message: "Checkout successful",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Checkout failed" });
  }
});

router.get("/history", auth, async (req, res) => {
  try {
    const userId = req.user._id;
    const receipts = await Receipt.find({ user: userId }).sort({
      createdAt: -1,
    });

    res.json(receipts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error fetching history" });
  }
});

module.exports = router;
