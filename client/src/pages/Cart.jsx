import React, { useContext, useEffect } from "react";
import { Minus, Plus, Trash } from "lucide-react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import CartItem from "../components/CartItem";

export default function Cart() {
  const { cart, total, fetchCart, updateItem, removeItem } = useContext(CartContext);

  useEffect(() => {
    fetchCart();
  }, []);

  const changeQty = async (id, qty) => {
    if (qty < 1) return;
    await updateItem({ productId: id, qty });
  };

  const remove = async (id) => {
    await removeItem(id);
  };

  return (
    <div className="max-w-3xl mx-auto mt-6">
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>

      {cart?.length === 0 ? (
        <div className="text-center text-gray-600">
          Your cart is empty.{" "}
          <Link to="/" className="text-blue-500 underline">
            Go shopping
          </Link>
        </div>
      ) : (
        <>
          {cart.map((i) => (
            <CartItem
  key={i.productId} 
  item={i}
  onDecrease={id => changeQty(id, i.qty - 1)}
  onIncrease={id => changeQty(id, i.qty + 1)}
  onRemove={id => remove(id)}
/>

          ))}

          <div className="text-right mt-4">
            <h3 className="text-xl font-semibold">
              Total: ${total.toFixed(2)}
            </h3>
            <Link
              to="/checkout"
              className="inline-block mt-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Proceed to Checkout
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
