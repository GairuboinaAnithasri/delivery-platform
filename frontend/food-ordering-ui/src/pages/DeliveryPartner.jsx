
import { useState } from "react";
import { Link } from "react-router-dom";

const partners = [
  { id: 1, name: "Ravi", vehicle: "Bike" },
  { id: 2, name: "Kiran", vehicle: "Scooter" },
  { id: 3, name: "Arun", vehicle: "Bike" }
];

export default function DeliveryPartner() {
  const [assigned, setAssigned] = useState(
    localStorage.getItem("deliveryPartner") || ""
  );

  function assignPartner(partner) {
    const order = JSON.parse(
      localStorage.getItem("currentOrder") || "null"
    );

    if (!order) {
      alert("No active order available. Place an order first.");
      return;
    }

    const updatedOrder = {
      ...order,
      deliveryPartner: partner.name,
      status: "Out for Delivery"
    };

    localStorage.setItem(
      "currentOrder",
      JSON.stringify(updatedOrder)
    );

    localStorage.setItem("deliveryPartner", partner.name);
    setAssigned(partner.name);

    alert(partner.name + " assigned successfully!");
  }

  return (
    <main className="module-page">
      <Link to="/">← Dashboard</Link>

      <h1>🛵 Delivery Partner Assignment</h1>

      <h2>Available Delivery Partners</h2>

      <div className="item-grid">
        {partners.map(partner => (
          <div className="content-box" key={partner.id}>
            <h1>🛵</h1>
            <h2>{partner.name}</h2>
            <p>Vehicle: {partner.vehicle}</p>

            <button onClick={() => assignPartner(partner)}>
              Assign Partner
            </button>
          </div>
        ))}
      </div>

      <div className="content-box">
        <h2>Assigned Partner</h2>
        <p>{assigned || "No partner assigned"}</p>
      </div>
    </main>
  );
}
