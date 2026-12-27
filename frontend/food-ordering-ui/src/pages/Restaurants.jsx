
import { useState } from "react";
import { Link } from "react-router-dom";

const restaurants = [
  { id: 1, name: "Spice Garden", place: "Vijayawada", type: "Indian", rating: 4.5, delivery: "30 mins" },
  { id: 2, name: "Biryani House", place: "Mangalagiri", type: "Biryani", rating: 4.7, delivery: "25 mins" },
  { id: 3, name: "Food Palace", place: "Guntur", type: "Multi Cuisine", rating: 4.3, delivery: "35 mins" },
  { id: 4, name: "Pizza Corner", place: "Tenali", type: "Fast Food", rating: 4.2, delivery: "30 mins" },
  { id: 5, name: "Royal Kitchen", place: "Hyderabad", type: "Indian", rating: 4.8, delivery: "40 mins" },
  { id: 6, name: "Chennai Treats", place: "Chennai", type: "South Indian", rating: 4.4, delivery: "35 mins" },
  { id: 7, name: "Bangalore Bites", place: "Bengaluru", type: "Multi Cuisine", rating: 4.6, delivery: "30 mins" }
];

function Restaurants() {
  const [place, setPlace] = useState("All");
  const [search, setSearch] = useState("");

  const places = ["All", ...new Set(restaurants.map(r => r.place))];

  const filteredRestaurants = restaurants.filter(r =>
    (place === "All" || r.place === place) &&
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-container">
      <h1>Explore Restaurants</h1>
      <p>Find restaurants near your location.</p>

      <input
        type="text"
        placeholder="Search restaurant..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <select value={place} onChange={e => setPlace(e.target.value)}>
        {places.map(p => <option key={p}>{p}</option>)}
      </select>

      <div className="restaurant-grid">
        {filteredRestaurants.map(r => (
          <div className="restaurant-card" key={r.id}>
            <h2>🍽️ {r.name}</h2>
            <p>📍 {r.place}</p>
            <p>Food: {r.type}</p>
            <p>⭐ {r.rating}</p>
            <p>Delivery: {r.delivery}</p>
            <Link to="/food-menu">View Menu</Link>
          </div>
        ))}
      </div>

      {filteredRestaurants.length === 0 && <p>No restaurants found.</p>}
    </div>
  );
}

export default Restaurants;
