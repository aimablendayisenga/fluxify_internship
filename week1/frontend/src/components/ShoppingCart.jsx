import { useState } from "react";
import ProductCard from "./ProductCard";
import CartSummary from "./CartSummary";

function ShoppingCart() {
  const [cartCount, setCartCount] = useState(0);

  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  return (
    <div className="shopping-container">
      <h1>Shopping Cart</h1>

      <CartSummary totalItems={cartCount} />

      <div className="products">
        <ProductCard
          name="Laptop"
          price={800}
          addToCart={addToCart}
        />

        <ProductCard
          name="Phone"
          price={500}
          addToCart={addToCart}
        />

        <ProductCard
          name="Headphones"
          price={120}
          addToCart={addToCart}
        />
      </div>
    </div>
  );
}

export default ShoppingCart;