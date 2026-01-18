import { useMemo } from "react";
import CartItem from "./CartItem";
import { Button, Divider } from "@mui/material";

const Cart = ({ cartProducts, setCartProducts, removeItem }) => {
  const total = useMemo(
    () =>
      cartProducts.reduce((acc, curr) => acc + curr.price * curr.quantity, 0),
    [cartProducts]
  );

  return (
    <div className="space-y-3">
      {cartProducts.length === 0 ? (
        <p className="text-center text-slate-500">Your cart is empty</p>
      ) : (
        cartProducts.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            setCartProducts={setCartProducts}
            removeItem={removeItem}
          />
        ))
      )}

      <Divider />

      <div className="flex justify-between font-semibold">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>

      <Button
        fullWidth
        variant="contained"
        color="success"
        disabled={cartProducts.length === 0}
      >
        Checkout
      </Button>
    </div>
  );
};

export default Cart;
