
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Cart() {
  const navigate = useNavigate();

  const [cart, setCart] = useState(
    () => JSON.parse(localStorage.getItem("foodCart") || "[]")
  );

  function save(list) {
    setCart(list);
    localStorage.setItem("foodCart", JSON.stringify(list));
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  function placeOrder() {
    if (!cart.length) {
      alert("Your cart is empty");
      return;
    }

    const order = {
      id: Date.now(),
      items: cart,
      total,
      status: "Pending",
      paymentStatus: "Pending"
    };

    localStorage.setItem("currentOrder", JSON.stringify(order));
    navigate("/payment");
  }

  return (
    <main className="module-page">
      <Link to="/">← Dashboard</Link>
      <h1>🛒 Cart and Order Management</h1>

      <section className="content-box">
        {!cart.length && <p>Your cart is empty.</p>}

        {cart.map((item, index) => (
          <div className="item-card" key={index}>
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <button onClick={() =>
              save(cart.filter((_, i) => i !== index))
            }>Remove</button>
          </div>
        ))}

        <h2>Total Amount: ₹{total}</h2>

        <button onClick={placeOrder}>
          Proceed to Payment
        </button>
      </section>
    </main>
  );
}
