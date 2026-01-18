import ProductCard from "./ProductCard";

const ProductList = ({ products, cartProducts, setCartProducts }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {products.map((item) => (
        <ProductCard
          key={item.id}
          item={item}
          cartProducts={cartProducts}
          setCartProducts={setCartProducts}
        />
      ))}
    </div>
  );
};

export default ProductList;
