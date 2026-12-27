
import { useState } from "react";
import { Link } from "react-router-dom";

export default function OrderTracking() {
  const [order, setOrder] = useState(
    () => JSON.parse(localStorage.getItem("currentOrder") || "null")
  );

  const statuses = [
    "Pending",
    "Preparing",
    "Out for Delivery",
    "Delivered"
  ];

  function updateStatus(status) {
    const updated = { ...order, status };
    setOrder(updated);
    localStorage.setItem("currentOrder", JSON.stringify(updated));
  }

  return (
    <main className="module-page">
      <Link to="/">← Dashboard</Link>
      <h1>📦 Order Tracking</h1>

      {!order ? (
        <section className="content-box">
          <p>No active orders.</p>
          <Link to="/search">Order Food</Link>
        </section>
      ) : (
        <section className="content-box">
          <h2>Order ID: {order.id}</h2>

          {statuses.map((status, index) => (
            <p key={status}>
              {index <= statuses.indexOf(order.status) ? "🟢" : "⚪"}
              {" "}{status}
            </p>
          ))}

          <h3>Total: ₹{order.total}</h3>
          <p>Payment: {order.paymentStatus}</p>
          <p>Delivery Partner: {order.deliveryPartner || "Not assigned"}</p>

          <h3>Update Status (Demo)</h3>

          <select value={order.status}
            onChange={e => updateStatus(e.target.value)}>
            {statuses.map(status => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </section>
      )}
    </main>
  );
}
