import { useCart } from "../contexts/CartContext";

const CartPage = () => {
  const { cartItems, increaseQty, decreaseQty, totalPrice } = useCart();

  if (cartItems.length === 0) return <h3>Your cart is empty</h3>;

  return (
    <div>
      <h2>Your Cart</h2>

      {cartItems.map((item) => (
        <div key={item.id}>
          <h4>{item.title}</h4>
          <p>₹ {item.price}</p>
          <p>Qty: {item.qty}</p>

          <button onClick={() => increaseQty(item.id)}>+</button>
          <button onClick={() => decreaseQty(item.id)}>-</button>
          <hr />
        </div>
      ))}

      <h3>Total: ₹ {totalPrice.toFixed(2)}</h3>
    </div>
  );
};

export default CartPage;
