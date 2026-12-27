
import { useState } from "react";

const foods = [
  { id: 1, name: "Chicken Biryani", category: "Non-Veg", type: "Biryani", price: 220, place: "Vijayawada", emoji: "🍗" },
  { id: 2, name: "Veg Biryani", category: "Veg", type: "Biryani", price: 150, place: "Mangalagiri", emoji: "🍚" },
  { id: 3, name: "Paneer Butter Masala", category: "Veg", type: "Main Course", price: 180, place: "Guntur", emoji: "🥘" },
  { id: 4, name: "Chicken Fried Rice", category: "Non-Veg", type: "Rice", price: 190, place: "Hyderabad", emoji: "🍛" },
  { id: 5, name: "Veg Pizza", category: "Veg", type: "Fast Food", price: 199, place: "Tenali", emoji: "🍕" },
  { id: 6, name: "Chicken Burger", category: "Non-Veg", type: "Fast Food", price: 160, place: "Chennai", emoji: "🍔" },
  { id: 7, name: "French Fries", category: "Veg", type: "Snacks", price: 100, place: "Bengaluru", emoji: "🍟" },
  { id: 8, name: "Ice Cream", category: "Veg", type: "Desserts", price: 80, place: "Vijayawada", emoji: "🍨" },
  { id: 9, name: "Gulab Jamun", category: "Veg", type: "Desserts", price: 70, place: "Guntur", emoji: "🍮" },
  { id: 10, name: "Masala Dosa", category: "Veg", type: "South Indian", price: 90, place: "Chennai", emoji: "🥞" },
  { id: 11, name: "Fish Fry", category: "Non-Veg", type: "Seafood", price: 250, place: "Vijayawada", emoji: "🐟" },
  { id: 12, name: "Mutton Biryani", category: "Non-Veg", type: "Biryani", price: 280, place: "Hyderabad", emoji: "🍖" }
];

function FoodMenu() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [place, setPlace] = useState("All");
  const [foodType, setFoodType] = useState("All");
  const [sort, setSort] = useState("default");

  const categories = ["All", "Veg", "Non-Veg"];
  const places = ["All", ...new Set(foods.map(f => f.place))];
  const types = ["All", ...new Set(foods.map(f => f.type))];

  let filteredFoods = foods.filter(food =>
    food.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || food.category === category) &&
    (place === "All" || food.place === place) &&
    (foodType === "All" || food.type === foodType)
  );

  if (sort === "low") {
    filteredFoods.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredFoods.sort((a, b) => b.price - a.price);
  }

  const addToCart = (food) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find(item => item.id === food.id);

    let updatedCart;

    if (existing) {
      updatedCart = cart.map(item =>
        item.id === food.id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      );
    } else {
      updatedCart = [...cart, { ...food, quantity: 1 }];
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    alert(food.name + " added to cart!");
  };

  return (
    <div className="page-container">
      <h1>Our Food Menu 🍽️</h1>
      <p>Choose your favourite food at affordable prices.</p>

      <div className="food-filters">
        <input
          placeholder="Search food..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select value={category} onChange={e => setCategory(e.target.value)}>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>

        <select value={place} onChange={e => setPlace(e.target.value)}>
          {places.map(p => <option key={p}>{p}</option>)}
        </select>

        <select value={foodType} onChange={e => setFoodType(e.target.value)}>
          {types.map(t => <option key={t}>{t}</option>)}
        </select>

        <select value={sort} onChange={e => setSort(e.target.value)}>
          <option value="default">Sort by Price</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </select>
      </div>

      <h3>{filteredFoods.length} Food Items Available</h3>

      <div className="food-grid">
        {filteredFoods.map(food => (
          <div className="food-card" key={food.id}>
            <div className="food-emoji">{food.emoji}</div>
            <h2>{food.name}</h2>
            <p>{food.category} | {food.type}</p>
            <p>📍 {food.place}</p>
            <h3>₹{food.price}</h3>
            <button onClick={() => addToCart(food)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {filteredFoods.length === 0 && <p>No food items found.</p>}
    </div>
  );
}

export default FoodMenu;
