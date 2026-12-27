
import { useState } from "react";
import { Link } from "react-router-dom";

const sampleFoods = [
  { id: "s1", name: "Chicken Biryani", price: 250, category: "Non-Veg", icon: "🍗" },
  { id: "s2", name: "Veg Biryani", price: 180, category: "Veg", icon: "🍛" },
  { id: "s3", name: "Pizza", price: 300, category: "Veg", icon: "🍕" },
  { id: "s4", name: "Burger", price: 150, category: "Non-Veg", icon: "🍔" },
  { id: "s5", name: "Ice Cream", price: 100, category: "Desserts", icon: "🍨" },
  { id: "s6", name: "Cold Coffee", price: 120, category: "Drinks", icon: "🥤" }
];

export default function FoodSearch() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [message, setMessage] = useState("");

  const menu = JSON.parse(localStorage.getItem("foodMenu") || "[]");
  const foods = [...sampleFoods, ...menu];

  const filtered = foods.filter(food =>
    food.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || food.category === category)
  );

  function addToCart(food) {
    const cart = JSON.parse(localStorage.getItem("foodCart") || "[]");
    localStorage.setItem("foodCart", JSON.stringify([...cart, food]));
    setMessage(food.name + " added to cart");
  }

  return (
    <main className="module-page">
      <Link to="/">← Dashboard</Link>
      <h1>🔍 Food Search and Filtering</h1>

      <div className="content-box">
        <input placeholder="Search food..." value={search}
          onChange={e => setSearch(e.target.value)} />

        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option>All</option>
          <option>Veg</option>
          <option>Non-Veg</option>
          <option>Drinks</option>
          <option>Desserts</option>
        </select>

        <p>{message}</p>
      </div>

      <div className="item-grid">
        {filtered.map(food => (
          <div className="content-box" key={food.id}>
            <h1>{food.icon || "🍽️"}</h1>
            <h3>{food.name}</h3>
            <p>{food.category}</p>
            <h3>₹{food.price}</h3>
            <button onClick={() => addToCart(food)}>Add to Cart</button>
          </div>
        ))}
      </div>

      {!filtered.length && <p>No food found.</p>}
    </main>
  );
}
