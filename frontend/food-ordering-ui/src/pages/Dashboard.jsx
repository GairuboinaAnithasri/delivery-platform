
import { Link } from "react-router-dom";
import "../styles/Dashboard.css";

const modules = [
  ["🏪", "Restaurant Management", "Register and manage restaurants", "/restaurants"],
  ["📋", "Food Menu Management", "Add, update and delete food", "/menu"],
  ["🔍", "Food Search and Filtering", "Find your favourite food", "/search"],
  ["🛒", "Cart and Order Management", "Manage your cart and orders", "/cart"],
  ["💳", "Online Payment", "Choose payment methods", "/payment"],
  ["🛵", "Delivery Partner Assignment", "Assign delivery partners", "/delivery"],
  ["📦", "Order Tracking", "Check your order status", "/tracking"],
  ["⭐", "Customer Reviews and Ratings", "Share your food experience", "/reviews"]
];

export default function Dashboard({ onLogout }) {
  return (
    <div className="dashboard">
      <header className="navbar">
        <h1>🍔 Foodie</h1>
        <button onClick={onLogout}>Logout</button>
      </header>

      <section className="hero">
        <h1>Welcome to Foodie!</h1>
        <p>Online Food Ordering System</p>
        <p>Explore all services in one place.</p>
      </section>

      <h2 className="section-title">Our Modules</h2>

      <div className="module-grid">
        {modules.map(([icon, title, description, path]) => (
          <Link to={path} className="module-card" key={path}>
            <div className="module-icon">{icon}</div>
            <h3>{title}</h3>
            <p>{description}</p>
            <span>Open Module →</span>
          </Link>
        ))}
      </div>

      <footer>© 2026 Foodie | Online Food Ordering System</footer>
    </div>
  );
}
