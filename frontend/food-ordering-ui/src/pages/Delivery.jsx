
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

  function assign(partner) {
    const order = JSON.parse(
      localStorage.getItem("currentOrder") || "null"
    );

    if (!order) {
      alert("No active order available");
      return;
    }

    const updated = {
      ...order,
      deliveryPartner: partner.name,
      status: "Out for Delivery"
    };

    localStorage.setItem("currentOrder", JSON.stringify(updated));
    localStorage.setItem("deliveryPartner", partner.name);
    setAssigned(partner.name);
  }

  return (
    <main className="module-page">
      <Link to="/">← Dashboard</Link>
      <h1>🛵 Delivery Partner Assignment</h1>

      <div className="item-grid">
        {partners.map(partner => (
          <section className="content-box" key={partner.id}>
            <h1>🛵</h1>
            <h2>{partner.name}</h2>
            <p>Vehicle: {partner.vehicle}</p>
            <p>Available for assignment</p>

            <button onClick={() => assign(partner)}>
              Assign Partner
            </button>
          </section>
        ))}
      </div>

      <section className="content-box">
        <h2>Assigned Delivery Partner</h2>
        <p>{assigned || "No partner assigned"}</p>
      </section>
    </main>
  );
}
