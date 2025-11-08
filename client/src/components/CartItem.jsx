import { Minus, Plus, Trash } from "lucide-react";

export default function CartItem({ item, onDecrease, onIncrease, onRemove }) {
  return (
    <div className="flex items-center bg-white rounded-lg p-3 shadow mb-3">
      <img src={item.image} alt="" className="h-16 w-16 object-contain mr-3" />
      <div className="flex-1">
        <h4 className="font-semibold">{item.title}</h4>
        <p className="text-gray-500">${item.price}</p>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={() => onDecrease(item.productId)}>
          <Minus size={16} />
        </button>
        <span>{item.qty}</span>
        <button onClick={() => onIncrease(item.productId)}>
          <Plus size={16} />
        </button>
        <button
          onClick={() => onRemove(item.productId)}
          className="text-red-500 ml-3"
        >
          <Trash size={18} />
        </button>
      </div>
    </div>
  );
}
