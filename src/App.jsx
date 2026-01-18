import { Container, Typography, Card } from "@mui/material";
import ProductList from "./Components/ProductList";
import Cart from "./Components/Cart";
import { useEffect, useState } from "react";

const App = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cartProducts, setCartProducts] = useState([]);

  // remove item from cart
  const removeItem = (id) => {
    setCartProducts((prev) => prev.filter((item) => item.id !== id));
  };

  // fetch products
  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("https://dummyjson.com/products");
        if (!res.ok) throw new Error("API failed");
        const data = await res.json();
        setProducts(data.products);
      } catch (err) {
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  if (loading) return <p className="text-center">Loading...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-6">
      <Container maxWidth="lg">
        <Typography variant="h4" align="center" gutterBottom>
          🛒 Mini E-commerce Cart
        </Typography>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="md:col-span-2 p-4 rounded-2xl shadow">
            <Typography variant="h6" className="mb-4">
              Products
            </Typography>

            <ProductList
              products={products}
              cartProducts={cartProducts}
              setCartProducts={setCartProducts}
            />
          </Card>

          <Card className="p-4 rounded-2xl shadow">
            <Typography variant="h6" className="mb-4">
              Your Cart
            </Typography>

            <Cart
              cartProducts={cartProducts}
              setCartProducts={setCartProducts}
              removeItem={removeItem}
            />
          </Card>
        </div>
      </Container>
    </div>
  );
};

export default App;
