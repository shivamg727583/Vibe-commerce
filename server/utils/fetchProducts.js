const axios = require("axios");
let cache = { data: null, expiresAt: 0 };
const TTL =
  (process.env.FAKESTORE_TTL_SECONDS &&
    Number(process.env.FAKESTORE_TTL_SECONDS)) ||
  3600;

async function fetchProducts() {
  const now = Date.now();
  if (cache.data && cache.expiresAt > now) return cache.data;
  const res = await axios.get("https://fakestoreapi.com/products");
  cache.data = res.data.map((p) => ({
    id: p.id,
    title: p.title,
    price: p.price,
    image: p.image,
    description: p.description,
  }));
  cache.expiresAt = now + TTL * 1000;
  return cache.data;
}

module.exports = { fetchProducts };
