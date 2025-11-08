const express = require("express");
const router = express.Router();
const auth = require("../middleware/AuthMiddleware");

router.get("/", auth, async (req, res) => {
  const cart = req.user.cart || [];
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  res.json({ cart, total });
});

router.post("/", auth, async (req, res) => {
  const { productId, title, price, image, qty = 1 } = req.body;
  const existing = req.user.cart.find((i) => i.productId === productId);
  if (existing) existing.qty += qty;
  else req.user.cart.push({ productId, title, price, image, qty });
  await req.user.save();
  const total = req.user.cart.reduce((s, i) => s + i.price * i.qty, 0);
  res.json({ cart: req.user.cart, total });
});

router.put("/", auth, async (req, res) => {
  const { productId, qty } = req.body;
  const item = req.user.cart.find((i) => i.productId === productId);
  if (!item) return res.status(404).json({ message: "Item not found" });
  item.qty = qty;
  await req.user.save();
  const total = req.user.cart.reduce((s, i) => s + i.price * i.qty, 0);
  res.json({ cart: req.user.cart, total });
});

router.delete("/:productId", auth, async (req, res) => {
  const pid = Number(req.params.productId);
  req.user.cart = req.user.cart.filter((i) => i.productId !== pid);
  await req.user.save();
  const total = req.user.cart.reduce((s, i) => s + i.price * i.qty, 0);
  res.json({ cart: req.user.cart, total });
});

module.exports = router;
