import { useEffect, useState } from "react";
import Checkout from "./Checkout.jsx";
import "./App.css";

const API_URL = "http://localhost:8081/api/foods";

function App() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cartOpen, setCartOpen] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);

  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("foodie_cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  // Fetch foods from MySQL through Spring Boot
  const fetchFoods = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(
          `Backend returned ${response.status}`
        );
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Invalid food data");
      }

      setFoods(data);
    } catch (err) {
      console.error("Food API Error:", err);
      setError(
        "Unable to load foods. Please check whether Spring Boot is running on port 8081."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  // Save cart after every change
  useEffect(() => {
    try {
      localStorage.setItem(
        "foodie_cart",
        JSON.stringify(cart)
      );
    } catch (err) {
      console.error("Cart storage error:", err);
    }
  }, [cart]);

  // Categories
  const categories = [
    "All",
    ...new Set(
      foods.map((food) => food.category)
    )
  ];

  // Search and filter
  const filteredFoods = foods.filter((food) => {
    const query = search.toLowerCase().trim();

    const matchesSearch =
      String(food.name || "")
        .toLowerCase()
        .includes(query) ||
      String(food.restaurant || "")
        .toLowerCase()
        .includes(query) ||
      String(food.category || "")
        .toLowerCase()
        .includes(query);

    const matchesCategory =
      category === "All" ||
      food.category === category;

    return matchesSearch && matchesCategory;
  });

  // Add to cart
  const addToCart = (food) => {
    setCart((previousCart) => {
      const existing = previousCart.find(
        (item) => item.id === food.id
      );

      if (existing) {
        return previousCart.map((item) =>
          item.id === food.id
            ? {
                ...item,
                quantity: item.quantity + 1
              }
            : item
        );
      }

      return [
        ...previousCart,
        { ...food, quantity: 1 }
      ];
    });
  };

  // Increase quantity
  const increaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1
            }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove from cart
  const removeFromCart = (id) => {
    setCart((previousCart) =>
      previousCart.filter(
        (item) => item.id !== id
      )
    );
  };

  // Clear cart
  const clearCart = () => {
    setCart([]);
  };

  // Calculate total quantity
  const totalItems = cart.reduce(
    (total, item) =>
      total + Number(item.quantity || 0),
    0
  );

  // Calculate total price
  const totalPrice = cart.reduce(
    (total, item) =>
      total +
      Number(item.price || 0) *
        Number(item.quantity || 0),
    0
  );

  const formatPrice = (price) => {
    return Number(price || 0).toFixed(2);
  };

  // Open checkout
  const openCheckout = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    setCartOpen(false);
    setShowCheckout(true);
  };

  // Back from checkout
  const closeCheckout = () => {
    setShowCheckout(false);
    setCartOpen(true);
  };

  return (
    <div className="app">

      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo">
          🍔 Foodie<span>.</span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#menu">Menu</a>
        </nav>

        <button
          className="cart-button"
          onClick={() => {
            setShowCheckout(false);
            setCartOpen(true);
          }}
        >
          🛒 Cart
          <span className="cart-count">
            {totalItems}
          </span>
        </button>
      </header>

      {/* CHECKOUT PAGE */}
      {showCheckout ? (
        <main
          style={{
            maxWidth: "700px",
            margin: "40px auto",
            padding: "20px"
          }}
        >
          <Checkout
            cart={cart}
            totalPrice={totalPrice}
            totalItems={totalItems}
            onClose={closeCheckout}
            onBack={closeCheckout}
          />
        </main>
      ) : (
        <>
          {/* HERO SECTION */}
          <section className="hero" id="home">
            <div className="hero-content">
              <span className="hero-tag">
                🔥 Delicious food, just one click away
              </span>

              <h1>
                Hungry? <br />
                We deliver{" "}
                <span>happiness.</span>
              </h1>

              <p>
                Explore delicious biryanis,
                pizzas, burgers, desserts and
                refreshing drinks from your
                favourite restaurants.
              </p>

              <a
                href="#menu"
                className="primary-button"
              >
                Order Now →
              </a>
            </div>

            <div className="hero-image">
              <img
                src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1000"
                alt="Delicious food"
              />

              <div className="hero-offer">
                <strong>{foods.length}</strong>
                <span>Delicious dishes</span>
              </div>
            </div>
          </section>

          {/* CATEGORIES */}
          <section
            className="categories-section"
            id="categories"
          >
            <div className="section-heading">
              <div>
                <span className="section-label">
                  EXPLORE FOOD
                </span>
                <h2>Popular Categories</h2>
              </div>
            </div>

            <div className="category-list">
              {categories.map((item) => (
                <button
                  key={item}
                  className={
                    category === item
                      ? "category-button active"
                      : "category-button"
                  }
                  onClick={() => {
                    setCategory(item);

                    document
                      .getElementById("menu")
                      ?.scrollIntoView({
                        behavior: "smooth"
                      });
                  }}
                >
                  {item === "All" && "🍽️ "}
                  {item === "Biryani" && "🍛 "}
                  {item === "Pizza" && "🍕 "}
                  {item === "Burger" && "🍔 "}
                  {item === "Desserts" && "🍰 "}
                  {item === "Drinks" && "🥤 "}
                  {item === "Snacks" && "🍟 "}
                  {item}
                </button>
              ))}
            </div>
          </section>

          {/* FOOD MENU */}
          <section
            className="menu-section"
            id="menu"
          >
            <div className="section-heading menu-heading">
              <div>
                <span className="section-label">
                  FRESH & DELICIOUS
                </span>

                <h2>
                  {category === "All"
                    ? "Our Food Menu"
                    : category}
                </h2>

                <p>
                  {filteredFoods.length} food items
                  available
                </p>
              </div>

              <div className="search-box">
                <span>🔍</span>

                <input
                  type="text"
                  placeholder="Search food or restaurant..."
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                />

                {search && (
                  <button
                    onClick={() => setSearch("")}
                  >
                    ×
                  </button>
                )}
              </div>
            </div>

            {/* LOADING */}
            {loading && (
              <div className="status-message">
                <div className="spinner"></div>
                <h3>
                  Loading delicious food...
                </h3>
                <p>Fetching items from database</p>
              </div>
            )}

            {/* API ERROR */}
            {!loading && error && (
              <div className="status-message error-message">
                <span className="status-icon">
                  ⚠️
                </span>

                <h3>Something went wrong</h3>

                <p>{error}</p>

                <button
                  className="primary-button"
                  onClick={fetchFoods}
                >
                  Try Again
                </button>
              </div>
            )}

            {/* NO RESULTS */}
            {!loading &&
              !error &&
              filteredFoods.length === 0 && (
                <div className="status-message">
                  <span className="status-icon">
                    🍽️
                  </span>

                  <h3>No food items found</h3>

                  <p>
                    Try another search or category.
                  </p>

                  <button
                    className="primary-button"
                    onClick={() => {
                      setSearch("");
                      setCategory("All");
                    }}
                  >
                    Show All Foods
                  </button>
                </div>
              )}

            {/* FOOD CARDS */}
            {!loading && !error && (
              <div className="food-grid">
                {filteredFoods.map((food) => {
                  const cartItem = cart.find(
                    (item) => item.id === food.id
                  );

                  return (
                    <article
                      className="food-card"
                      key={food.id}
                    >
                      <div className="food-image">
                        {food.image && (
                          <img
                            src={food.image}
                            alt={food.name}
                            loading="lazy"
                            onError={(event) => {
                              event.currentTarget.style.display =
                                "none";
                            }}
                          />
                        )}

                        <span className="food-category">
                          {food.category}
                        </span>

                        <span className="food-rating">
                          ⭐ {food.rating}
                        </span>
                      </div>

                      <div className="food-details">
                        <h3>{food.name}</h3>

                        <p className="restaurant-name">
                          📍 {food.restaurant}
                        </p>

                        <div className="food-bottom">
                          <div className="food-price">
                            <span>Price</span>

                            <strong>
                              ₹{formatPrice(food.price)}
                            </strong>
                          </div>

                          {cartItem ? (
                            <div className="quantity-control">
                              <button
                                onClick={() =>
                                  decreaseQuantity(
                                    food.id
                                  )
                                }
                              >
                                −
                              </button>

                              <span>
                                {cartItem.quantity}
                              </span>

                              <button
                                onClick={() =>
                                  increaseQuantity(
                                    food.id
                                  )
                                }
                              >
                                +
                              </button>
                            </div>
                          ) : (
                            <button
                              className="add-button"
                              onClick={() =>
                                addToCart(food)
                              }
                            >
                              + Add
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* FLOATING CART */}
          {totalItems > 0 && (
            <button
              className="floating-cart"
              onClick={() => setCartOpen(true)}
            >
              <span>
                🛒 {totalItems} item(s)
              </span>

              <strong>
                ₹{formatPrice(totalPrice)}
              </strong>

              <span>View Cart →</span>
            </button>
          )}
        </>
      )}

      {/* CART SIDEBAR */}
      {cartOpen && !showCheckout && (
        <div
          className="cart-overlay"
          onClick={() => setCartOpen(false)}
        >
          <aside
            className="cart-sidebar"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="cart-header">
              <div>
                <h2>🛒 Your Cart</h2>
                <p>{totalItems} item(s)</p>
              </div>

              <button
                className="close-button"
                onClick={() => setCartOpen(false)}
              >
                ×
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <span>🛒</span>
                <h3>Your cart is empty</h3>
                <p>Add your favourite food items.</p>

                <button
                  className="primary-button"
                  onClick={() =>
                    setCartOpen(false)
                  }
                >
                  Explore Menu
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div
                      className="cart-item"
                      key={item.id}
                    >
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                        />
                      ) : (
                        <div>🍽️</div>
                      )}

                      <div className="cart-item-info">
                        <h4>{item.name}</h4>

                        <p>
                          ₹{formatPrice(item.price)}
                          {" "}each
                        </p>

                        <div className="quantity-control">
                          <button
                            onClick={() =>
                              decreaseQuantity(
                                item.id
                              )
                            }
                          >
                            −
                          </button>

                          <span>
                            {item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              increaseQuantity(
                                item.id
                              )
                            }
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="cart-item-right">
                        <strong>
                          ₹
                          {formatPrice(
                            Number(item.price) *
                              item.quantity
                          )}
                        </strong>

                        <button
                          className="remove-button"
                          onClick={() =>
                            removeFromCart(
                              item.id
                            )
                          }
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-footer">
                  <button
                    className="clear-button"
                    onClick={clearCart}
                  >
                    Clear Cart
                  </button>

                  <div className="total-row">
                    <span>Total Amount</span>

                    <strong>
                      ₹{formatPrice(totalPrice)}
                    </strong>
                  </div>

                  <button
                    className="checkout-button"
                    onClick={openCheckout}
                  >
                    Proceed to Checkout →
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <div>
          <h2>🍔 Foodie.</h2>
          <p>
            Delicious food delivered with love.
          </p>
        </div>

        <p>
          © {new Date().getFullYear()} Foodie.
          All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;