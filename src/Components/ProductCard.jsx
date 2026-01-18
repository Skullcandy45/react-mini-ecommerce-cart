import { Card, Typography, Button } from "@mui/material";
import { ShoppingCart, UserMinus } from "lucide-react";
import { memo } from "react";

const ProductCard = ({ item, cartProducts, setCartProducts }) => {
  const isInCart = cartProducts.some((p) => p.id === item.id);

  const addToCart = () => {
    setCartProducts((prev) => [...prev, { ...item, quantity: 1 }]);
  };

  const removeFromCart = () => {
    setCartProducts((prev) => prev.filter((p) => p.id !== item.id));
  };

  return (
    <Card className="p-4 rounded-xl shadow hover:shadow-lg transition">
      <img
        src={item.thumbnail}
        alt={item.title}
        className="h-36 w-full object-contain mb-3"
      />

      <Typography variant="subtitle1" className="font-semibold">
        {item.title}
      </Typography>

      <Typography variant="body2" className="text-slate-500 mb-2">
        {item.description}
      </Typography>

      <div className="flex justify-between items-center">
        <span className="text-lg font-bold text-emerald-600">
          ${item.price}
        </span>

        {isInCart ? (
          <Button
            onClick={removeFromCart}
            variant="contained"
            startIcon={<UserMinus size={18} />}
          >
            Remove
          </Button>
        ) : (
          <Button
            onClick={addToCart}
            variant="contained"
            startIcon={<ShoppingCart size={18} />}
          >
            Add to Cart
          </Button>
        )}
      </div>
    </Card>
  );
};

export default memo(ProductCard);
