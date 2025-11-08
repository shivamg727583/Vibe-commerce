import { ShoppingCart } from "lucide-react";
export default function ProductCard({ product, onAdd }) {
  return (
    <div className="bg-white rounded-2xl shadow p-4 flex flex-col items-center hover:shadow-md transition">
      <img
        src={product.image}
        alt={product.title}
        className="h-40 object-contain mb-3"
      />
      <h3 className="font-semibold text-center line-clamp-2">
        {product.title}
      </h3>
      <p className="text-blue-600 font-bold mt-2 mb-3">${product.price}</p>
      <button
        onClick={onAdd}
        className="bg-blue-500 text-white px-4 py-2 rounded-full flex items-center gap-2 hover:bg-blue-600"
      >
        <ShoppingCart size={18} /> Add to Cart
      </button>
    </div>
  );
}
