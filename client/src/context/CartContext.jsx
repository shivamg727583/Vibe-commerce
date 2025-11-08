import React, { createContext, useState, useEffect, useContext } from "react";
import { getCart, addToCart, updateCart, removeFromCart } from "../api/api";
import { AuthContext } from "./AuthContext";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const { token } = useContext(AuthContext);
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  const fetchCart = async () => {
    if (!token) return;
    const res = await getCart();
    setCart(res.data.cart);
    setTotal(res.data.total);
  };

  useEffect(() => {
    fetchCart();
  }, [token]);

  const addItem = async (item) => {
    await addToCart(item);
    await fetchCart();
  };

  const updateItem = async (payload) => {
    await updateCart(payload);
    await fetchCart();
  };


  const removeItem = async (id) => {
    await removeFromCart(id);
    await fetchCart();
  };

  return (
    <CartContext.Provider
      value={{ cart, total, fetchCart, addItem, updateItem, removeItem }}
    >
      {children}
    </CartContext.Provider>
  );
}
