import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { checkout } from "../api/api";
import ReceiptModal from "../components/ReciptModal";

export default function Checkout() {
  const { cart, total} = useContext(CartContext);
  const [loading, setLoading] = useState(false);
  const [receipt, setReceipt] = useState(null);

  const handleCheckout = async () => {
    try {
      setLoading(true);
      const res = await checkout(cart);
      
      setReceipt(res.data.receipt);
     
   
    } catch {
      alert("Checkout failed. Please try again.");
    }
     finally {
      setLoading(false);
    }
  };

  if (cart.length === 0)
    return (
      <div className="text-center mt-10 text-gray-600">
        Your cart is empty. <a href="/" className="text-blue-500 underline">Shop now</a>
      </div>
    );

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-6 mt-8">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>

      <div className="space-y-4">
        {cart.map((item) => (
          <div key={item.productId} className="flex justify-between items-center border-b pb-2">
            <div>
              <h4 className="font-semibold">{item.title}</h4>
              <p className="text-gray-500">
                {item.qty} × ${item.price}
              </p>
            </div>
            <p className="font-semibold">${(item.price * item.qty).toFixed(2)}</p>
          </div>
        ))}
      </div>

      <div className="text-right mt-4 border-t pt-3">
        <h3 className="text-xl font-bold">Total: ${total.toFixed(2)}</h3>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          onClick={handleCheckout}
          disabled={loading}
          className={`px-6 py-2 rounded text-white font-semibold ${
            loading ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"
          }`}
        >
          {loading ? "Processing..." : "Complete Payment"}
        </button>
      </div>

      {receipt && (
        <ReceiptModal receipt={receipt} onClose={() => setReceipt(null)} />
      )}
    </div>
  );
}
