
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Payment() {
  const navigate = useNavigate();
  const [method, setMethod] = useState("UPI");

  const order = JSON.parse(
    localStorage.getItem("currentOrder") || "null"
  );

  function confirmPayment() {
    if (!order) {
      alert("Please place an order first");
      return;
    }

    const updated = {
      ...order,
      paymentMethod: method,
      paymentStatus: method === "Cash on Delivery"
        ? "Pending"
        : "Demo Completed",
      status: "Preparing"
    };

    localStorage.setItem("currentOrder", JSON.stringify(updated));
    localStorage.removeItem("foodCart");

    alert("Order confirmed successfully!");
    navigate("/tracking");
  }

  return (
    <main className="module-page">
      <Link to="/">← Dashboard</Link>
      <h1>💳 Online Payment</h1>

      <section className="content-box">
        <h2>Payment Details</h2>
        <h3>Amount: ₹{order?.total || 0}</h3>

        <label>Choose Payment Method</label>

        <select value={method} onChange={e => setMethod(e.target.value)}>
          <option>UPI</option>
          <option>Credit Card</option>
          <option>Debit Card</option>
          <option>Cash on Delivery</option>
        </select>

        <button onClick={confirmPayment}>
          Confirm Order
        </button>
      </section>
    </main>
  );
}
