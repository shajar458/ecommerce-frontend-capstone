import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";

const CheckoutPage = () => {
  const { isAuthenticated, login } = useAuth();
  const { cartItems, totalPrice, clearCart } = useCart();

  if (!isAuthenticated) {
    return (
      <div>
        <h3>Please login to continue</h3>
        <button onClick={login}>Login</button>
      </div>
    );
  }

  if (cartItems.length === 0) return <h3>Your cart is empty</h3>;

  const placeOrder = () => {
    alert("Order placed successfully!");
    clearCart();
  };

  return (
    <div>
      <h2>Order Summary</h2>

      {cartItems.map((item) => (
        <p key={item.id}>
          {item.title} × {item.qty}
        </p>
      ))}

      <h3>Total: ₹ {totalPrice.toFixed(2)}</h3>

      <button onClick={placeOrder}>Place Order</button>
    </div>
  );
};

export default CheckoutPage;
