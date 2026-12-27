
import { useEffect, useState } from "react";
import "./modules.css";

const initialFoods = [
  { id: 1, name: "Chicken Biryani", category: "Biryani", restaurant: "Paradise", price: 250, rating: 4.8, emoji: "🍛" },
  { id: 2, name: "Margherita Pizza", category: "Pizza", restaurant: "Pizza House", price: 299, rating: 4.6, emoji: "🍕" },
  { id: 3, name: "Cheese Burger", category: "Burger", restaurant: "Burger Hub", price: 180, rating: 4.5, emoji: "🍔" },
  { id: 4, name: "Veg Fried Rice", category: "Rice", restaurant: "Spice Kitchen", price: 150, rating: 4.4, emoji: "🍚" },
  { id: 5, name: "Chocolate Cake", category: "Dessert", restaurant: "Sweet Treats", price: 220, rating: 4.7, emoji: "🍰" },
  { id: 6, name: "Cold Coffee", category: "Drinks", restaurant: "Cafe Delight", price: 120, rating: 4.3, emoji: "☕" },
  { id: 7, name: "Paneer Pizza", category: "Pizza", restaurant: "Pizza House", price: 320, rating: 4.8, emoji: "🍕" },
  { id: 8, name: "Masala Dosa", category: "Breakfast", restaurant: "Spice Kitchen", price: 100, rating: 4.6, emoji: "🥞" }
];

const initialRestaurants = [
  { id: 1, name: "Paradise", cuisine: "Biryani", location: "Vijayawada", rating: 4.8, emoji: "🍛", status: "Open" },
  { id: 2, name: "Pizza House", cuisine: "Pizza", location: "Mangalagiri", rating: 4.6, emoji: "🍕", status: "Open" },
  { id: 3, name: "Burger Hub", cuisine: "Fast Food", location: "Vijayawada", rating: 4.5, emoji: "🍔", status: "Open" },
  { id: 4, name: "Spice Kitchen", cuisine: "Indian", location: "Mangalagiri", rating: 4.7, emoji: "🥘", status: "Open" }
];

const initialPartners = [
  { id: 1, name: "Rahul", phone: "9876543210", vehicle: "Bike", available: true },
  { id: 2, name: "Arjun", phone: "9876543211", vehicle: "Scooter", available: true }
];

const statuses = [
  "Placed",
  "Confirmed",
  "Preparing",
  "Ready for Pickup",
  "Picked Up",
  "On the Way",
  "Delivered"
];

function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem("foodie_module_" + key);
      return saved ? JSON.parse(saved) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    localStorage.setItem("foodie_module_" + key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

const money = value => `₹${Number(value).toFixed(2)}`;

function FoodCard({ food, addToCart }) {
  return (
    <article className="fm-food-card">
      <div className="fm-food-image">
        <span>{food.emoji}</span>
        <small>⭐ {food.rating}</small>
      </div>

      <div className="fm-food-content">
        <small>{food.category}</small>
        <h3>{food.name}</h3>
        <p>{food.restaurant}</p>

        <div className="fm-food-bottom">
          <strong>{money(food.price)}</strong>
          <button onClick={() => addToCart(food)}>
            + Add
          </button>
        </div>
      </div>
    </article>
  );
}

export default function FoodieModules() {
  const [page, setPage] = useState("Home");

  const [foods, setFoods] = useStored("foods", initialFoods);
  const [restaurants, setRestaurants] = useStored(
    "restaurants", initialRestaurants
  );
  const [partners, setPartners] = useStored(
    "partners", initialPartners
  );
  const [cart, setCart] = useStored("cart", []);
  const [orders, setOrders] = useStored("orders", []);
  const [reviews, setReviews] = useStored("reviews", []);
  const [notifications, setNotifications] = useStored(
    "notifications", []
  );
  const [accounts, setAccounts] = useStored("accounts", []);

  const [session, setSession] = useStored("session", null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [restaurantFilter, setRestaurantFilter] = useState("All");

  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [payment, setPayment] = useState("UPI");
  const [trackingId, setTrackingId] = useState(null);

  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("Login");
  const [role, setRole] = useState("Customer");
  const [authForm, setAuthForm] = useState({
    name: "", email: "", password: ""
  });

  const [foodForm, setFoodForm] = useState({
    name: "",
    restaurant: "",
    category: "Biryani",
    price: "",
    rating: 4.5,
    emoji: "🍛"
  });

  const [editingFood, setEditingFood] = useState(null);

  const [restaurantForm, setRestaurantForm] = useState({
    name: "", cuisine: "", location: "", emoji: "🍽️"
  });

  const [partnerForm, setPartnerForm] = useState({
    name: "", phone: "", vehicle: "Bike"
  });

  const [reviewForm, setReviewForm] = useState({
    restaurant: "",
    rating: 5,
    comment: ""
  });

  const [message, setMessage] = useState("");

  function notify(text) {
    setMessage(text);
    setNotifications(old => [
      { id: Date.now(), text, date: new Date().toLocaleString() },
      ...old
    ]);
    setTimeout(() => setMessage(""), 3000);
  }

  function navigate(target) {
    setPage(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const categories = [
    "All", ...new Set(foods.map(f => f.category))
  ];

  const icons = {
    All: "🍽️",
    Biryani: "🍛",
    Pizza: "🍕",
    Burger: "🍔",
    Rice: "🍚",
    Dessert: "🍰",
    Drinks: "🥤",
    Breakfast: "🥞"
  };

  let filteredFoods = foods.filter(food =>
    `${food.name} ${food.restaurant} ${food.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (category !== "All") {
    filteredFoods = filteredFoods.filter(
      food => food.category === category
    );
  }

  if (restaurantFilter !== "All") {
    filteredFoods = filteredFoods.filter(
      food => food.restaurant === restaurantFilter
    );
  }

  if (sort === "low") {
    filteredFoods.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredFoods.sort((a, b) => b.price - a.price);
  } else if (sort === "rating") {
    filteredFoods.sort((a, b) => b.rating - a.rating);
  }

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity, 0
  );

  const deliveryFee = cart.length ? 30 : 0;
  const tax = subtotal * 0.05;
  const total = subtotal + deliveryFee + tax;

  const selectedOrder =
    orders.find(order => order.id === trackingId) ||
    orders[0];

  function addToCart(food) {
    setCart(old => {
      const existing = old.find(item => item.id === food.id);

      if (existing) {
        return old.map(item =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...old, { ...food, quantity: 1 }];
    });

    notify(`${food.name} added to cart`);
  }

  function changeQuantity(id, amount) {
    setCart(old =>
      old
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  }

  function handleAuth(e) {
    e.preventDefault();

    const email = authForm.email.trim().toLowerCase();

    if (authMode === "Register") {
      if (!authForm.name || !email || !authForm.password) {
        notify("Enter all registration details");
        return;
      }

      if (accounts.some(account => account.email === email)) {
        notify("Account already exists");
        return;
      }

      const newAccount = {
        id: Date.now(),
        name: authForm.name,
        email,
        password: authForm.password,
        role
      };

      setAccounts(old => [...old, newAccount]);
      setSession({
        name: newAccount.name,
        email,
        role
      });

      setAuthOpen(false);
      notify(`${role} registered successfully`);
    } else {
      const account = accounts.find(
        item =>
          item.email === email &&
          item.password === authForm.password &&
          item.role === role
      );

      if (!account) {
        notify("Invalid email, password or role");
        return;
      }

      setSession({
        name: account.name,
        email: account.email,
        role: account.role
      });

      setAuthOpen(false);
      notify(`Welcome, ${account.name}`);

      if (role === "Restaurant") navigate("Restaurant Dashboard");
      if (role === "Delivery") navigate("Delivery Dashboard");
      if (role === "Admin") navigate("Admin Dashboard");
    }
  }

  function placeOrder() {
    if (!cart.length) {
      notify("Your cart is empty");
      return;
    }

    if (!address.trim() || !phone.trim()) {
      notify("Enter delivery address and phone number");
      return;
    }

    const order = {
      id: Date.now(),
      customer: session?.name || "Guest",
      items: cart,
      total,
      address,
      phone,
      payment,
      paymentStatus:
        payment === "Cash on Delivery"
          ? "Pay on Delivery"
          : "Demo Payment",
      status: "Placed",
      partner: null,
      date: new Date().toLocaleString()
    };

    setOrders(old => [order, ...old]);
    setTrackingId(order.id);
    setCart([]);
    setAddress("");
    setPhone("");

    notify(`Order #${order.id} placed successfully`);
    navigate("Tracking");
  }

  function updateOrder(id, changes) {
    setOrders(old =>
      old.map(order =>
        order.id === id ? { ...order, ...changes } : order
      )
    );

    notify("Order updated successfully");
  }

  function assignPartner(order) {
    const partner = partners.find(item => item.available);

    if (!partner) {
      notify("No available delivery partner");
      return;
    }

    updateOrder(order.id, {
      partner,
      status: "Ready for Pickup"
    });

    setPartners(old =>
      old.map(item =>
        item.id === partner.id
          ? { ...item, available: false }
          : item
      )
    );
  }

  function markDelivered(order) {
    updateOrder(order.id, { status: "Delivered" });

    if (order.partner) {
      setPartners(old =>
        old.map(partner =>
          partner.id === order.partner.id
            ? { ...partner, available: true }
            : partner
        )
      );
    }
  }

  function saveFood(e) {
    e.preventDefault();

    if (!foodForm.name || !foodForm.restaurant || !foodForm.price) {
      notify("Enter food details");
      return;
    }

    const food = {
      ...foodForm,
      price: Number(foodForm.price),
      rating: Number(foodForm.rating)
    };

    if (editingFood !== null) {
      setFoods(old =>
        old.map(item =>
          item.id === editingFood
            ? { ...food, id: editingFood }
            : item
        )
      );
      notify("Food item updated");
    } else {
      setFoods(old => [
        ...old, { ...food, id: Date.now() }
      ]);
      notify("Food item added");
    }

    setEditingFood(null);
    setFoodForm({
      name: "",
      restaurant: "",
      category: "Biryani",
      price: "",
      rating: 4.5,
      emoji: "🍛"
    });
  }

  function editFood(food) {
    setFoodForm(food);
    setEditingFood(food.id);
    navigate("Restaurant Dashboard");
  }

  function deleteFood(id) {
    setFoods(old => old.filter(food => food.id !== id));
    notify("Food item deleted");
  }

  function addRestaurant(e) {
    e.preventDefault();

    if (!restaurantForm.name || !restaurantForm.location) {
      notify("Enter restaurant details");
      return;
    }

    setRestaurants(old => [
      ...old,
      {
        ...restaurantForm,
        id: Date.now(),
        rating: 5,
        status: "Open"
      }
    ]);

    setRestaurantForm({
      name: "", cuisine: "", location: "", emoji: "🍽️"
    });

    notify("Restaurant added successfully");
  }

  function addPartner(e) {
    e.preventDefault();

    if (!partnerForm.name || !partnerForm.phone) {
      notify("Enter partner details");
      return;
    }

    setPartners(old => [
      ...old,
      {
        ...partnerForm,
        id: Date.now(),
        available: true
      }
    ]);

    setPartnerForm({
      name: "", phone: "", vehicle: "Bike"
    });

    notify("Delivery partner added");
  }

  function submitReview(e) {
    e.preventDefault();

    if (!reviewForm.restaurant || !reviewForm.comment.trim()) {
      notify("Select restaurant and enter review");
      return;
    }

    setReviews(old => [
      {
        ...reviewForm,
        id: Date.now(),
        customer: session?.name || "Guest",
        date: new Date().toLocaleDateString()
      },
      ...old
    ]);

    setReviewForm({
      restaurant: "", rating: 5, comment: ""
    });

    notify("Review submitted successfully");
  }

  const navItems = [
    "Home", "Menu", "Restaurants", "My Orders", "Tracking"
  ];

  return (
    <div className="fm-app">

      <header className="fm-nav">
        <div className="fm-logo" onClick={() => navigate("Home")}>
          🍴 Food<span>ie.</span>
        </div>

        <nav>
          {navItems.map(item => (
            <button
              key={item}
              className={page === item ? "fm-active" : ""}
              onClick={() => navigate(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="fm-nav-actions">
          <button onClick={() => navigate("Notifications")}>
            🔔
          </button>

          <button onClick={() => navigate("Cart")}>
            🛒 {cart.reduce((n, item) => n + item.quantity, 0)}
          </button>

          {session ? (
            <button onClick={() => navigate("Profile")}>
              {session.name}
            </button>
          ) : (
            <button
              className="fm-primary"
              onClick={() => setAuthOpen(true)}
            >
              Sign In
            </button>
          )}
        </div>
      </header>

      {/* MODULE 1: HOMEPAGE */}

      {page === "Home" && (
        <>
          <section className="fm-hero">
            <div>
              <span className="fm-tag">
                FRESH FOOD · FAST DELIVERY
              </span>

              <h1>
                Good food.
                <br />
                <span>Great mood.</span>
              </h1>

              <p>
                Discover delicious food from your favourite
                restaurants and get it delivered to your doorstep.
              </p>

              <div className="fm-hero-search">
                <input
                  placeholder="Search food or restaurant..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
                <button
                  className="fm-primary"
                  onClick={() => navigate("Menu")}
                >
                  Search
                </button>
              </div>

              <div className="fm-hero-buttons">
                <button
                  className="fm-primary"
                  onClick={() => navigate("Menu")}
                >
                  Order Now →
                </button>

                <button onClick={() => navigate("Restaurants")}>
                  Explore Restaurants
                </button>
              </div>
            </div>

            <div className="fm-hero-art">
              <div className="fm-circle"></div>
              <span>🍔</span>
              <small>⚡ Fast Delivery</small>
              <small>⭐ Fresh & Delicious</small>
            </div>
          </section>

          <section className="fm-section">
            <div className="fm-section-heading">
              <div>
                <small>EXPLORE</small>
                <h2>What's on your mind?</h2>
              </div>
            </div>

            <div className="fm-categories">
              {categories.filter(c => c !== "All").map(c => (
                <button
                  key={c}
                  onClick={() => {
                    setCategory(c);
                    navigate("Menu");
                  }}
                >
                  <span>{icons[c] || "🍽️"}</span>
                  {c}
                </button>
              ))}
            </div>
          </section>

          <section className="fm-section">
            <div className="fm-section-heading">
              <div>
                <small>CUSTOMER FAVOURITES</small>
                <h2>Trending Food</h2>
              </div>
              <button onClick={() => navigate("Menu")}>
                View All →
              </button>
            </div>

            <div className="fm-food-grid">
              {foods.slice(0, 4).map(food => (
                <FoodCard
                  key={food.id}
                  food={food}
                  addToCart={addToCart}
                />
              ))}
            </div>
          </section>

          <section className="fm-partner-banner">
            <div>
              <small>GROW WITH FOODIE</small>
              <h2>Become a restaurant or delivery partner.</h2>
              <p>
                Manage orders, menus and deliveries from one platform.
              </p>
            </div>

            <div>
              <button onClick={() => navigate("Restaurant Dashboard")}>
                Restaurant Partner
              </button>
              <button onClick={() => navigate("Delivery Dashboard")}>
                Delivery Partner
              </button>
            </div>
          </section>
        </>
      )}

      {/* MODULE 2: FOOD SEARCH AND FILTERING */}

      {page === "Menu" && (
        <main className="fm-page">
          <div className="fm-heading">
            <small>DISCOVER DELICIOUS FOOD</small>
            <h1>Food Menu</h1>
            <p>Search, filter and order your favourite dishes.</p>
          </div>

          <div className="fm-filters">
            <input
              placeholder="Search food, category, restaurant..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            <select
              value={restaurantFilter}
              onChange={e => setRestaurantFilter(e.target.value)}
            >
              <option value="All">All Restaurants</option>
              {restaurants.map(r => (
                <option key={r.id}>{r.name}</option>
              ))}
            </select>

            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
            >
              <option value="default">Sort by</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          <div className="fm-filter-buttons">
            {categories.map(c => (
              <button
                key={c}
                className={category === c ? "selected" : ""}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <p>{filteredFoods.length} food items available</p>

          <div className="fm-food-grid">
            {filteredFoods.map(food => (
              <FoodCard
                key={food.id}
                food={food}
                addToCart={addToCart}
              />
            ))}
          </div>

          {!filteredFoods.length && (
            <div className="fm-empty">No food items found.</div>
          )}
        </main>
      )}

      {/* MODULE 3: RESTAURANTS */}

      {page === "Restaurants" && (
        <main className="fm-page">
          <div className="fm-heading">
            <small>NEAR YOU</small>
            <h1>Explore Restaurants</h1>
            <p>Choose from our restaurant collection.</p>
          </div>

          <div className="fm-restaurant-grid">
            {restaurants.map(r => (
              <article className="fm-panel fm-restaurant" key={r.id}>
                <div className="fm-restaurant-image">{r.emoji}</div>
                <h2>{r.name}</h2>
                <p>{r.cuisine} · {r.location}</p>
                <p>⭐ {r.rating} · {r.status}</p>

                <button
                  className="fm-primary"
                  onClick={() => {
                    setRestaurantFilter(r.name);
                    navigate("Menu");
                  }}
                >
                  View Menu
                </button>
              </article>
            ))}
          </div>
        </main>
      )}

      {/* MODULE 4: CART AND CHECKOUT */}

      {page === "Cart" && (
        <main className="fm-page">
          <div className="fm-heading">
            <small>ALMOST THERE</small>
            <h1>Your Cart</h1>
          </div>

          {!cart.length ? (
            <div className="fm-empty">
              <h2>🛒 Your cart is empty</h2>
              <button
                className="fm-primary"
                onClick={() => navigate("Menu")}
              >
                Browse Food
              </button>
            </div>
          ) : (
            <div className="fm-two-column">
              <div>
                {cart.map(item => (
                  <div className="fm-panel fm-cart-item" key={item.id}>
                    <span className="fm-cart-emoji">{item.emoji}</span>

                    <div className="fm-grow">
                      <h3>{item.name}</h3>
                      <p>{item.restaurant}</p>
                      <strong>
                        {money(item.price * item.quantity)}
                      </strong>
                    </div>

                    <div className="fm-quantity">
                      <button
                        onClick={() => changeQuantity(item.id, -1)}
                      >−</button>

                      {item.quantity}

                      <button
                        onClick={() => changeQuantity(item.id, 1)}
                      >+</button>
                    </div>

                    <button
                      onClick={() =>
                        setCart(old =>
                          old.filter(f => f.id !== item.id)
                        )
                      }
                    >
                      🗑️
                    </button>
                  </div>
                ))}
              </div>

              <div className="fm-panel">
                <h2>Bill Summary</h2>

                <div className="fm-bill">
                  <p><span>Subtotal</span><span>{money(subtotal)}</span></p>
                  <p><span>Delivery</span><span>{money(deliveryFee)}</span></p>
                  <p><span>Tax (5%)</span><span>{money(tax)}</span></p>
                  <p className="fm-total">
                    <strong>Total</strong>
                    <strong>{money(total)}</strong>
                  </p>
                </div>

                <button
                  className="fm-primary fm-full"
                  onClick={() => navigate("Checkout")}
                >
                  Proceed to Checkout →
                </button>
              </div>
            </div>
          )}
        </main>
      )}

      {/* MODULE 5: PAYMENT */}

      {page === "Checkout" && (
        <main className="fm-page">
          <div className="fm-heading">
            <small>SECURE CHECKOUT DEMO</small>
            <h1>Delivery & Payment</h1>
          </div>

          <div className="fm-two-column">
            <div className="fm-panel">
              <h2>Delivery Details</h2>

              <textarea
                placeholder="Enter complete delivery address"
                value={address}
                onChange={e => setAddress(e.target.value)}
              />

              <input
                placeholder="Phone number"
                value={phone}
                onChange={e => setPhone(e.target.value)}
              />

              <h2>Payment Method</h2>

              {[
                "UPI",
                "Debit / Credit Card",
                "Net Banking",
                "Cash on Delivery"
              ].map(method => (
                <label className="fm-payment" key={method}>
                  <input
                    type="radio"
                    name="payment"
                    checked={payment === method}
                    onChange={() => setPayment(method)}
                  />
                  {method}
                </label>
              ))}
            </div>

            <div className="fm-panel">
              <h2>Order Summary</h2>

              {cart.map(item => (
                <p key={item.id}>
                  {item.name} × {item.quantity}
                </p>
              ))}

              <div className="fm-bill">
                <p className="fm-total">
                  <strong>Total</strong>
                  <strong>{money(total)}</strong>
                </p>
              </div>

              <p>Selected: {payment}</p>

              <button
                className="fm-primary fm-full"
                onClick={placeOrder}
              >
                Place Order
              </button>

              <small>Demo checkout — no real money is charged.</small>
            </div>
          </div>
        </main>
      )}

      {/* MODULE 6: ORDER MANAGEMENT */}

      {page === "My Orders" && (
        <main className="fm-page">
          <div className="fm-heading">
            <small>YOUR PURCHASES</small>
            <h1>My Orders</h1>
          </div>

          {!orders.length && (
            <div className="fm-empty">No orders placed yet.</div>
          )}

          {orders.map(order => (
            <div className="fm-panel fm-order" key={order.id}>
              <div>
                <h3>Order #{order.id}</h3>
                <p>{order.date}</p>
                <p>
                  {order.items.map(i => i.name).join(", ")}
                </p>
                <strong>{money(order.total)}</strong>
              </div>

              <span className="fm-status">{order.status}</span>

              <button
                onClick={() => {
                  setTrackingId(order.id);
                  navigate("Tracking");
                }}
              >
                Track Order
              </button>
            </div>
          ))}
        </main>
      )}

      {/* MODULE 7: ORDER TRACKING */}

      {page === "Tracking" && (
        <main className="fm-page">
          <div className="fm-heading">
            <small>FOLLOW YOUR FOOD</small>
            <h1>Order Tracking</h1>
          </div>

          {!selectedOrder ? (
            <div className="fm-empty">
              Place an order to start tracking.
            </div>
          ) : (
            <div className="fm-two-column">
              <div className="fm-panel">
                <h2>Order #{selectedOrder.id}</h2>

                <div className="fm-timeline">
                  {statuses.map((status, index) => {
                    const current = statuses.indexOf(
                      selectedOrder.status
                    );

                    return (
                      <div
                        key={status}
                        className={
                          "fm-step " +
                          (index <= current ? "done" : "")
                        }
                      >
                        <span>
                          {index <= current ? "✓" : index + 1}
                        </span>
                        <div>
                          <strong>{status}</strong>
                          <p>
                            {index <= current
                              ? "Completed / Current"
                              : "Pending"}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="fm-panel">
                <div className="fm-map">
                  <span>🏠</span>
                  <span>🛵</span>
                  <span>📍</span>
                </div>

                <h2>Delivery Partner</h2>

                {selectedOrder.partner ? (
                  <>
                    <p>👤 {selectedOrder.partner.name}</p>
                    <p>📞 {selectedOrder.partner.phone}</p>
                    <p>🛵 {selectedOrder.partner.vehicle}</p>
                  </>
                ) : (
                  <p>Waiting for partner assignment.</p>
                )}

                <h3>{selectedOrder.status}</h3>
                <small>Illustrative tracking, not live GPS.</small>
              </div>
            </div>
          )}
        </main>
      )}

      {/* MODULE 8: RESTAURANT AND FOOD MANAGEMENT */}

      {page === "Restaurant Dashboard" && (
        <main className="fm-page">
          <div className="fm-heading">
            <small>RESTAURANT PARTNER</small>
            <h1>Restaurant Dashboard</h1>
          </div>

          <div className="fm-stats">
            <div className="fm-panel">
              <p>Restaurants</p><h1>{restaurants.length}</h1>
            </div>
            <div className="fm-panel">
              <p>Menu Items</p><h1>{foods.length}</h1>
            </div>
            <div className="fm-panel">
              <p>Total Orders</p><h1>{orders.length}</h1>
            </div>
          </div>

          <div className="fm-two-column">
            <form className="fm-panel" onSubmit={addRestaurant}>
              <h2>Register Restaurant</h2>

              <input
                placeholder="Restaurant name"
                value={restaurantForm.name}
                onChange={e =>
                  setRestaurantForm({
                    ...restaurantForm, name: e.target.value
                  })
                }
              />

              <input
                placeholder="Cuisine"
                value={restaurantForm.cuisine}
                onChange={e =>
                  setRestaurantForm({
                    ...restaurantForm, cuisine: e.target.value
                  })
                }
              />

              <input
                placeholder="Location"
                value={restaurantForm.location}
                onChange={e =>
                  setRestaurantForm({
                    ...restaurantForm, location: e.target.value
                  })
                }
              />

              <input
                placeholder="Food emoji"
                value={restaurantForm.emoji}
                onChange={e =>
                  setRestaurantForm({
                    ...restaurantForm, emoji: e.target.value
                  })
                }
              />

              <button className="fm-primary">
                Add Restaurant
              </button>
            </form>

            <form className="fm-panel" onSubmit={saveFood}>
              <h2>
                {editingFood !== null ? "Edit Food Item" : "Add Food Item"}
              </h2>

              <input
                placeholder="Food name"
                value={foodForm.name}
                onChange={e =>
                  setFoodForm({
                    ...foodForm, name: e.target.value
                  })
                }
              />

              <select
                value={foodForm.restaurant}
                onChange={e =>
                  setFoodForm({
                    ...foodForm, restaurant: e.target.value
                  })
                }
              >
                <option value="">Select Restaurant</option>
                {restaurants.map(r => (
                  <option key={r.id}>{r.name}</option>
                ))}
              </select>

              <input
                placeholder="Category"
                value={foodForm.category}
                onChange={e =>
                  setFoodForm({
                    ...foodForm, category: e.target.value
                  })
                }
              />

              <input
                type="number"
                min="1"
                placeholder="Price"
                value={foodForm.price}
                onChange={e =>
                  setFoodForm({
                    ...foodForm, price: e.target.value
                  })
                }
              />

              <input
                placeholder="Food emoji"
                value={foodForm.emoji}
                onChange={e =>
                  setFoodForm({
                    ...foodForm, emoji: e.target.value
                  })
                }
              />

              <button className="fm-primary">
                {editingFood !== null ? "Update Food" : "Add to Menu"}
              </button>
            </form>
          </div>

          <section className="fm-section-inner">
            <h2>Manage Food Menu</h2>

            {foods.map(food => (
              <div className="fm-panel fm-manage-row" key={food.id}>
                <span>{food.emoji}</span>
                <div className="fm-grow">
                  <strong>{food.name}</strong>
                  <p>{food.restaurant} · {money(food.price)}</p>
                </div>

                <button onClick={() => editFood(food)}>Edit</button>
                <button onClick={() => deleteFood(food.id)}>Delete</button>
              </div>
            ))}
          </section>

          <section className="fm-section-inner">
            <h2>Incoming Orders</h2>

            {orders.map(order => (
              <div className="fm-panel fm-order" key={order.id}>
                <div>
                  <strong>#{order.id} — {order.customer}</strong>
                  <p>
                    {order.items.map(i => i.name).join(", ")}
                  </p>
                </div>

                <select
                  value={order.status}
                  onChange={e =>
                    updateOrder(order.id, {
                      status: e.target.value
                    })
                  }
                >
                  {statuses.map(status => (
                    <option key={status}>{status}</option>
                  ))}
                </select>

                <button onClick={() => assignPartner(order)}>
                  Assign Partner
                </button>
              </div>
            ))}
          </section>
        </main>
      )}

      {/* MODULE 9: DELIVERY PARTNER MANAGEMENT */}

      {page === "Delivery Dashboard" && (
        <main className="fm-page">
          <div className="fm-heading">
            <small>DELIVERY PARTNER</small>
            <h1>Delivery Dashboard</h1>
          </div>

          <form className="fm-panel" onSubmit={addPartner}>
            <h2>Register Delivery Partner</h2>

            <input
              placeholder="Partner name"
              value={partnerForm.name}
              onChange={e =>
                setPartnerForm({
                  ...partnerForm, name: e.target.value
                })
              }
            />

            <input
              placeholder="Phone number"
              value={partnerForm.phone}
              onChange={e =>
                setPartnerForm({
                  ...partnerForm, phone: e.target.value
                })
              }
            />

            <select
              value={partnerForm.vehicle}
              onChange={e =>
                setPartnerForm({
                  ...partnerForm, vehicle: e.target.value
                })
              }
            >
              <option>Bike</option>
              <option>Scooter</option>
              <option>Bicycle</option>
            </select>

            <button className="fm-primary">Register Partner</button>
          </form>

          <h2>Available Delivery Partners</h2>

          {partners.map(partner => (
            <div className="fm-panel fm-manage-row" key={partner.id}>
              <span>🛵</span>
              <div className="fm-grow">
                <strong>{partner.name}</strong>
                <p>{partner.vehicle} · {partner.phone}</p>
              </div>
              <span className="fm-status">
                {partner.available ? "Available" : "Busy"}
              </span>
            </div>
          ))}

          <h2>Delivery Orders</h2>

          {orders.filter(order => order.partner).map(order => (
            <div className="fm-panel" key={order.id}>
              <h3>Order #{order.id}</h3>
              <p>Partner: {order.partner.name}</p>
              <p>Address: {order.address}</p>
              <p>Phone: {order.phone}</p>
              <p>Status: {order.status}</p>

              <div className="fm-actions">
                <button
                  onClick={() =>
                    updateOrder(order.id, { status: "Picked Up" })
                  }
                >
                  Pick Up
                </button>

                <button
                  onClick={() =>
                    updateOrder(order.id, { status: "On the Way" })
                  }
                >
                  On the Way
                </button>

                <button
                  className="fm-primary"
                  onClick={() => markDelivered(order)}
                >
                  Mark Delivered
                </button>
              </div>
            </div>
          ))}
        </main>
      )}

      {/* MODULE 10: REVIEWS AND RATINGS */}

      {page === "Reviews" && (
        <main className="fm-page">
          <div className="fm-heading">
            <small>YOUR FEEDBACK MATTERS</small>
            <h1>Reviews & Ratings</h1>
          </div>

          <div className="fm-two-column">
            <form className="fm-panel" onSubmit={submitReview}>
              <h2>Write a Review</h2>

              <select
                value={reviewForm.restaurant}
                onChange={e =>
                  setReviewForm({
                    ...reviewForm, restaurant: e.target.value
                  })
                }
              >
                <option value="">Select Restaurant</option>
                {restaurants.map(r => (
                  <option key={r.id}>{r.name}</option>
                ))}
              </select>

              <select
                value={reviewForm.rating}
                onChange={e =>
                  setReviewForm({
                    ...reviewForm, rating: Number(e.target.value)
                  })
                }
              >
                {[5, 4, 3, 2, 1].map(r => (
                  <option key={r} value={r}>
                    {"⭐".repeat(r)}
                  </option>
                ))}
              </select>

              <textarea
                placeholder="Share your food experience..."
                value={reviewForm.comment}
                onChange={e =>
                  setReviewForm({
                    ...reviewForm, comment: e.target.value
                  })
                }
              />

              <button className="fm-primary">Submit Review</button>
            </form>

            <div>
              {reviews.length === 0 && (
                <div className="fm-empty">No reviews yet.</div>
              )}

              {reviews.map(review => (
                <div className="fm-panel" key={review.id}>
                  <strong>{review.customer}</strong>
                  <p>{"⭐".repeat(review.rating)}</p>
                  <h3>{review.restaurant}</h3>
                  <p>{review.comment}</p>
                  <small>{review.date}</small>
                </div>
              ))}
            </div>
          </div>
        </main>
      )}

      {/* MODULE 11: NOTIFICATIONS */}

      {page === "Notifications" && (
        <main className="fm-page">
          <div className="fm-heading">
            <small>STAY UPDATED</small>
            <h1>Notifications</h1>
          </div>

          <button onClick={() => setNotifications([])}>
            Clear All
          </button>

          {!notifications.length && (
            <div className="fm-empty">No notifications.</div>
          )}

          {notifications.map(item => (
            <div className="fm-panel" key={item.id}>
              <strong>🔔 {item.text}</strong>
              <p>{item.date}</p>
            </div>
          ))}
        </main>
      )}

      {/* MODULE 12: PROFILE */}

      {page === "Profile" && (
        <main className="fm-page">
          <div className="fm-panel fm-profile">
            <div className="fm-avatar">👤</div>
            <h1>{session?.name || "Guest"}</h1>
            <p>{session?.email || "Not signed in"}</p>
            <p>Role: {session?.role || "Customer"}</p>

            {session?.role === "Restaurant" && (
              <button onClick={() => navigate("Restaurant Dashboard")}>
                Restaurant Dashboard
              </button>
            )}

            {session?.role === "Delivery" && (
              <button onClick={() => navigate("Delivery Dashboard")}>
                Delivery Dashboard
              </button>
            )}

            {session?.role === "Admin" && (
              <button onClick={() => navigate("Admin Dashboard")}>
                Admin Dashboard
              </button>
            )}

            <button onClick={() => navigate("My Orders")}>
              My Orders
            </button>

            <button
              className="fm-primary"
              onClick={() => {
                setSession(null);
                navigate("Home");
                notify("Logged out");
              }}
            >
              Logout
            </button>
          </div>
        </main>
      )}

      {/* MODULE 13: ADMIN DASHBOARD */}

      {page === "Admin Dashboard" && (
        <main className="fm-page">
          <div className="fm-heading">
            <small>PLATFORM MANAGEMENT</small>
            <h1>Admin Dashboard</h1>
          </div>

          <div className="fm-stats">
            <div className="fm-panel">
              <p>Restaurants</p><h1>{restaurants.length}</h1>
            </div>
            <div className="fm-panel">
              <p>Customers</p>
              <h1>
                {accounts.filter(a => a.role === "Customer").length}
              </h1>
            </div>
            <div className="fm-panel">
              <p>Orders</p><h1>{orders.length}</h1>
            </div>
          </div>

          <div className="fm-panel">
            <h2>Registered Accounts</h2>

            {accounts.map(account => (
              <div className="fm-manage-row" key={account.id}>
                <div className="fm-grow">
                  <strong>{account.name}</strong>
                  <p>{account.email}</p>
                </div>
                <span>{account.role}</span>
              </div>
            ))}
          </div>

          <div className="fm-panel">
            <h2>Manage Restaurants</h2>

            {restaurants.map(r => (
              <div className="fm-manage-row" key={r.id}>
                <strong className="fm-grow">{r.name}</strong>

                <button
                  onClick={() =>
                    setRestaurants(old =>
                      old.map(item =>
                        item.id === r.id
                          ? {
                              ...item,
                              status: item.status === "Open"
                                ? "Closed" : "Open"
                            }
                          : item
                      )
                    )
                  }
                >
                  {r.status}
                </button>

                <button
                  onClick={() =>
                    setRestaurants(old =>
                      old.filter(item => item.id !== r.id)
                    )
                  }
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="fm-panel">
            <h2>All Orders</h2>

            {orders.map(order => (
              <div className="fm-manage-row" key={order.id}>
                <div className="fm-grow">
                  <strong>#{order.id}</strong>
                  <p>{order.customer} · {money(order.total)}</p>
                </div>
                <span>{order.status}</span>
              </div>
            ))}
          </div>
        </main>
      )}

      <footer className="fm-footer">
        <div>
          <h2>Food<span>ie.</span></h2>
          <p>Good food delivered with care.</p>
        </div>

        <div>
          <h3>Explore</h3>
          {["Home", "Menu", "Restaurants", "My Orders"].map(item => (
            <button key={item} onClick={() => navigate(item)}>
              {item}
            </button>
          ))}
        </div>

        <div>
          <h3>Partners</h3>
          <button onClick={() => navigate("Restaurant Dashboard")}>
            Restaurant
          </button>
          <button onClick={() => navigate("Delivery Dashboard")}>
            Delivery
          </button>
          <button onClick={() => navigate("Admin Dashboard")}>
            Admin
          </button>
        </div>

        <div>
          <h3>Support</h3>
          <button onClick={() => navigate("Tracking")}>Tracking</button>
          <button onClick={() => navigate("Reviews")}>Reviews</button>
          <button onClick={() => navigate("Notifications")}>
            Notifications
          </button>
        </div>
      </footer>

      {/* AUTHENTICATION MODAL */}

      {authOpen && (
        <div className="fm-overlay">
          <div className="fm-modal">
            <button
              className="fm-close"
              onClick={() => setAuthOpen(false)}
            >
              ✕
            </button>

            <div className="fm-avatar">🍴</div>

            <h2>
              {authMode === "Login" ? "Welcome Back" : "Join Foodie"}
            </h2>

            <p>Select your account type</p>

            <div className="fm-role-tabs">
              {["Customer", "Restaurant", "Delivery", "Admin"].map(r => (
                <button
                  key={r}
                  className={role === r ? "selected" : ""}
                  onClick={() => setRole(r)}
                >
                  {r}
                </button>
              ))}
            </div>

            <form onSubmit={handleAuth}>
              {authMode === "Register" && (
                <input
                  placeholder="Full name"
                  value={authForm.name}
                  onChange={e =>
                    setAuthForm({
                      ...authForm, name: e.target.value
                    })
                  }
                />
              )}

              <input
                type="email"
                placeholder="Email"
                value={authForm.email}
                onChange={e =>
                  setAuthForm({
                    ...authForm, email: e.target.value
                  })
                }
              />

              <input
                type="password"
                placeholder="Password"
                value={authForm.password}
                onChange={e =>
                  setAuthForm({
                    ...authForm, password: e.target.value
                  })
                }
              />

              <button className="fm-primary fm-full">
                {authMode}
              </button>
            </form>

            <button
              onClick={() =>
                setAuthMode(
                  authMode === "Login" ? "Register" : "Login"
                )
              }
            >
              {authMode === "Login"
                ? "Create new account"
                : "Already have an account? Login"}
            </button>

            <small>Local demo authentication only.</small>
          </div>
        </div>
      )}

      {message && (
        <div className="fm-toast">{message}</div>
      )}
    </div>
  );
}
