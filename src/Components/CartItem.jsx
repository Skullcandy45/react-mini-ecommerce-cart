import { Minus, Plus, Trash2 } from "lucide-react";

const CartItem = ({ item, setCartProducts, removeItem }) => {
  const increaseQty = () => {
    setCartProducts((prev) =>
      prev.map((p) =>
        p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p
      )
    );
  };

  const decreaseQty = () => {
    if (item.quantity === 1) {
      removeItem(item.id);
      return;
    }

    setCartProducts((prev) =>
      prev.map((p) =>
        p.id === item.id ? { ...p, quantity: p.quantity - 1 } : p
      )
    );
  };

  return (
    <div className="flex justify-between items-center bg-slate-50 border rounded-lg p-2">
      <div>
        <p className="font-medium text-sm">{item.title}</p>
        <p className="text-xs text-slate-500">
          ${(item.price * item.quantity).toFixed(2)}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button className="p-1 border rounded" onClick={decreaseQty}>
          <Minus size={14} />
        </button>

        <span className="text-sm font-medium">{item.quantity}</span>

        <button className="p-1 border rounded" onClick={increaseQty}>
          <Plus size={14} />
        </button>

        <button
          className="p-1 text-red-500"
          onClick={() => removeItem(item.id)}
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
