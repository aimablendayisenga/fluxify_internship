function CartSummary({ totalItems }) {
  return (
    <div className="cart-summary">
      <h2>Cart Items: {totalItems}</h2>
    </div>
  );
}

export default CartSummary;