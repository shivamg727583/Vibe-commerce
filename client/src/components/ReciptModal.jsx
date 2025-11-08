import React from "react";
import { useNavigate } from "react-router-dom";

export default function ReceiptModal({ receipt, onClose }) {
  const navigate = useNavigate();

  const handleClose = () => {
    onClose();
    navigate("/cart");
  };


  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-lg w-96 text-center">
        <h3 className="text-xl font-bold mb-2">Receipt</h3>
        <p className="mb-1">
          Total: <span className="font-semibold">${receipt.total}</span>
        </p>
        <p className="mb-1">
          Date: {new Date(receipt.createdAt).toLocaleString()}
        </p>
        {receipt.buyer && (
          <p className="mb-3">
            Buyer: {receipt.buyer.name} -  ({receipt.buyer.email})
          </p>
        )}
        <button
          onClick={handleClose}
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Close
        </button>
      </div>
    </div>
  );
}
