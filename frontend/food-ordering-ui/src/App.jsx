
import { useEffect, useState } from "react";
import Checkout from "./Checkout.jsx";
import "./App.css";

const API_URL = "http://localhost:8081/api/foods";

const AUTH_URL = import.meta.env.VITE_AUTH_URL || "http://localhost:8081/api/auth";
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const defaultFoods = [
  { id: 1, name: "Chicken Dum Biryani", category: "Biryani", restaurant: "Paradise Biryani", price: 250, rating: 4.8, image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600" },
  { id: 2, name: "Hyderabadi Biryani", category: "Biryani", restaurant: "Bawarchi Restaurant", price: 280, rating: 4.9, image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=600" },
  { id: 3, name: "Mutton Biryani", category: "Biryani", restaurant: "Mehfil Restaurant", price: 320, rating: 4.7, image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600" },
  { id: 4, name: "Chicken Fry Piece Biryani", category: "Biryani", restaurant: "Spice Kitchen", price: 270, rating: 4.6, image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=600" },
  { id: 5, name: "Paneer Biryani", category: "Biryani", restaurant: "Green Leaf", price: 210, rating: 4.5, image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600" },

  { id: 6, name: "Margherita Pizza", category: "Pizza", restaurant: "Domino's Pizza", price: 199, rating: 4.5, image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600" },
  { id: 7, name: "Farmhouse Pizza", category: "Pizza", restaurant: "Pizza Hut", price: 299, rating: 4.7, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600" },
  { id: 8, name: "Cheese Burst Pizza", category: "Pizza", restaurant: "Oven Story", price: 349, rating: 4.8, image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600" },
  { id: 9, name: "Paneer Tikka Pizza", category: "Pizza", restaurant: "Pizza Corner", price: 279, rating: 4.6, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600" },
  { id: 10, name: "Veg Loaded Pizza", category: "Pizza", restaurant: "Italian Kitchen", price: 259, rating: 4.4, image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600" },

  { id: 11, name: "Classic Veg Burger", category: "Burger", restaurant: "Burger King", price: 129, rating: 4.3, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600" },
  { id: 12, name: "Chicken Cheese Burger", category: "Burger", restaurant: "McDonald's", price: 179, rating: 4.7, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=600" },
  { id: 13, name: "Double Patty Burger", category: "Burger", restaurant: "Burger House", price: 229, rating: 4.8, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600" },
  { id: 14, name: "Crispy Chicken Burger", category: "Burger", restaurant: "Food Express", price: 199, rating: 4.6, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=600" },
  { id: 15, name: "Paneer Burger", category: "Burger", restaurant: "Veg Treat", price: 149, rating: 4.4, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600" },

  { id: 16, name: "Chocolate Cake", category: "Desserts", restaurant: "Cake World", price: 120, rating: 4.8, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600" },
  { id: 17, name: "Black Forest Cake", category: "Desserts", restaurant: "Sweet Magic", price: 150, rating: 4.7, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600" },
  { id: 18, name: "Chocolate Brownie", category: "Desserts", restaurant: "Dessert House", price: 99, rating: 4.6, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600" },
  { id: 19, name: "Vanilla Ice Cream", category: "Desserts", restaurant: "Cream Stone", price: 89, rating: 4.5, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600" },
  { id: 20, name: "Gulab Jamun", category: "Desserts", restaurant: "Indian Sweets", price: 80, rating: 4.8, image: "https://images.unsplash.com/photo-1666190092159-1e5c7d2a5e8f?w=600" },

  { id: 21, name: "Cold Coffee", category: "Drinks", restaurant: "Cafe Coffee Day", price: 110, rating: 4.5, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600" },
  { id: 22, name: "Fresh Lime Soda", category: "Drinks", restaurant: "Juice Junction", price: 60, rating: 4.4, image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=600" },
  { id: 23, name: "Mango Milkshake", category: "Drinks", restaurant: "Shake Corner", price: 100, rating: 4.7, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600" },
  { id: 24, name: "Chocolate Milkshake", category: "Drinks", restaurant: "Cool Drinks", price: 120, rating: 4.6, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600" },
  { id: 25, name: "Orange Juice", category: "Drinks", restaurant: "Fresh Juice Bar", price: 70, rating: 4.3, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600" },

  { id: 26, name: "French Fries", category: "Snacks", restaurant: "Snack Point", price: 99, rating: 4.5, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600" },
  { id: 27, name: "Chicken Nuggets", category: "Snacks", restaurant: "Crispy Corner", price: 149, rating: 4.7, image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=600" },
  { id: 28, name: "Veg Sandwich", category: "Snacks", restaurant: "Sandwich Hub", price: 89, rating: 4.3, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600" },
  { id: 29, name: "Chicken Shawarma", category: "Snacks", restaurant: "Arabian Bites", price: 160, rating: 4.8, image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600" },
  { id: 30, name: "Samosa", category: "Snacks", restaurant: "Tasty Snacks", price: 30, rating: 4.4, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600" }
];

function App() {
  const [foods, setFoods] = useState(defaultFoods);
  const [user, setUser] = useState(() => read("foodie_user", null));
  const [authMode, setAuthMode] = useState(null);
  const [pendingCheckout, setPendingCheckout] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authMessage, setAuthMessage] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const [credentials, setCredentials] = useState({name:"",email:"",password:"",confirmPassword:""});
  const openAuth = (mode, pending = false) => { setAuthMode(mode); setPendingCheckout(pending); setAuthError(""); setAuthMessage(""); setCredentials({name:"",email:"",password:"",confirmPassword:""}); };
  const submitAuth = async event => {
    event.preventDefault(); setAuthError(""); setAuthMessage("");
    const {name,email,password,confirmPassword} = credentials;
    if (!email.trim() || !password || (authMode === "register" && (!name.trim() || password.length < 8 || password !== confirmPassword))) { setAuthError("Enter valid details. Registration requires a name, matching passwords and at least 8 characters."); return; }
    setAuthBusy(true);
    try {
      const response = await fetch(`${AUTH_URL}/${authMode}`, {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(authMode === "register" ? {name:name.trim(),email:email.trim(),password} : {email:email.trim(),password})});
      const raw = await response.text(); let data; try { data = raw ? JSON.parse(raw) : {}; } catch { data = raw; }
      if (!response.ok) throw new Error(typeof data === "string" ? (data || `Authentication failed (${response.status}).`) : data?.message || data?.error || (response.status === 401 ? "Invalid email or password." : `Authentication failed (${response.status}).`));
      if (authMode === "register") { setAuthMode("login"); setCredentials({name:"",email:email.trim(),password:"",confirmPassword:""}); setAuthMessage("Registration successful. Please log in."); return; }
      if (typeof data === "string" && data.trim().toLowerCase() !== "login successful") throw new Error(data || "Login failed.");
      if (!data || data.success === false) throw new Error(data?.message || "Login failed.");
      const token = data.token || data.accessToken || data.jwt || data.data?.token;
      const profile = data.user || data.customer || data.data?.user || data.data?.customer || data.data || data;
      const displayName = profile.name || profile.fullName || profile.customerName;
      const session = {name:displayName || email.trim().split("@")[0],email:profile.email || email.trim(),token:token || null};
      localStorage.setItem("foodie_user",JSON.stringify(session)); setUser(session); setAuthMode(null); setCredentials({name:"",email:"",password:"",confirmPassword:""});
      if (pendingCheckout) { setPendingCheckout(false); setCartOpen(false); setShowCheckout(true); }
    } catch(err) { setAuthError(err.message === "Failed to fetch" ? "Cannot connect to authentication backend on port 8081. Check the server and CORS." : err.message); } finally { setAuthBusy(false); }
  };
  const logout = () => { localStorage.removeItem("foodie_user"); setUser(null); setShowCheckout(false); setCartOpen(false); setPendingCheckout(false); };
  const [loading, setLoading] = useState(false);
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

  const fetchFoods = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Backend error");

      const data = await response.json();

      if (!Array.isArray(data)) throw new Error("Invalid food data");

      // Use database data when available, otherwise use default foods
      setFoods(data.length > 0 ? data : defaultFoods);
    } catch (err) {
      console.error(err);
      setFoods(defaultFoods);
      setError("Showing sample food items because the backend is unavailable.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  useEffect(() => {
    localStorage.setItem("foodie_cart", JSON.stringify(cart));
  }, [cart]);

  const categories = [
    "All",
    ...new Set(foods.map(food => food.category).filter(Boolean))
  ];

  const filteredFoods = foods.filter(food => {
    const query = search.toLowerCase().trim();

    const matchesSearch =
      String(food.name || "").toLowerCase().includes(query) ||
      String(food.restaurant || "").toLowerCase().includes(query) ||
      String(food.category || "").toLowerCase().includes(query);

    const matchesCategory =
      category === "All" || food.category === category;

    return matchesSearch && matchesCategory;
  });

  const addToCart = food => {
    setCart(previousCart => {
      const existing = previousCart.find(item => item.id === food.id);

      if (existing) {
        return previousCart.map(item =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...food, quantity: 1 }];
    });
  };

  const increaseQuantity = id => {
    setCart(previousCart =>
      previousCart.map(item =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQuantity = id => {
    setCart(previousCart =>
      previousCart
        .map(item =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const removeFromCart = id => {
    setCart(previousCart => previousCart.filter(item => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const totalItems = cart.reduce(
    (total, item) => total + Number(item.quantity || 0), 0
  );

  const totalPrice = cart.reduce(
    (total, item) =>
      total + Number(item.price || 0) * Number(item.quantity || 0), 0
  );

  const formatPrice = price => Number(price || 0).toFixed(2);

  const openCheckout = () => {
    if (!cart.length) {
      alert("Your cart is empty!");
      return;
    }
    if (!user) { setCartOpen(false); openAuth("login", true); return; }
    setCartOpen(false);
    setShowCheckout(true);
  };

  const closeCheckout = () => {
    setShowCheckout(false);
    setCartOpen(true);
  };

  return (
    <div className="app">
      <header className="navbar">
        <a href="#home" className="logo">🍔 Foodie<span>.</span></a>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#menu">Menu</a>
        </nav>
        <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
          {user ? <><span>👤 {user.name}</span><button type="button" onClick={logout}>Logout</button></> : <><button type="button" style={{background:"linear-gradient(135deg,#ff512f,#f09819)",color:"white",border:0,borderRadius:24,padding:"10px 22px",fontWeight:700,cursor:"pointer"}} onClick={() => openAuth("login")}>Login</button><button type="button" style={{background:"linear-gradient(135deg,#8e2de2,#4a00e0)",color:"white",border:0,borderRadius:24,padding:"10px 22px",fontWeight:700,cursor:"pointer"}} onClick={() => openAuth("register")}>Register</button></>}
        <button className="cart-button" onClick={() => {
          setShowCheckout(false);
          setCartOpen(true);
        }}>
          🛒 Cart <span className="cart-count">{totalItems}</span>
        </button>
        </div>
      </header>
      {authMode && <div style={{position:"fixed",inset:0,zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",padding:16,background:"rgba(0,0,0,0.6)"}}>
        <section role="dialog" aria-modal="true" aria-labelledby="auth-title" style={{boxSizing:"border-box",background:"white",color:"#222",borderRadius:20,padding:28,width:"100%",maxWidth:420,maxHeight:"90vh",overflowY:"auto",boxShadow:"0 16px 45px #0005"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><h2 id="auth-title" style={{color:"#f4511e"}}>{authMode === "login" ? "🍔 Welcome Back!" : "🍔 Create Account"}</h2><button type="button" aria-label="Close login" onClick={() => {setAuthMode(null);setPendingCheckout(false);}}>×</button></div>
          {pendingCheckout && <p>Please log in to continue to checkout.</p>}
          {authError && <p role="alert" style={{color:"#b91c1c"}}>{authError}</p>}{authMessage && <p role="status" style={{color:"#15803d"}}>{authMessage}</p>}
          <form onSubmit={submitAuth} style={{display:"grid",gap:12}}>
            {authMode === "register" && <label>Full name<input autoFocus required autoComplete="name" value={credentials.name} onChange={e=>setCredentials({...credentials,name:e.target.value})} style={{display:"block",width:"100%",padding:10}}/></label>}
            <label>Email<input autoFocus={authMode === "login"} required type="email" autoComplete="email" value={credentials.email} onChange={e=>setCredentials({...credentials,email:e.target.value})} style={{display:"block",width:"100%",padding:10}}/></label>
            <label>Password<input required type="password" minLength={authMode === "register" ? 8 : undefined} autoComplete={authMode === "login" ? "current-password" : "new-password"} value={credentials.password} onChange={e=>setCredentials({...credentials,password:e.target.value})} style={{display:"block",width:"100%",padding:10}}/></label>
            {authMode === "register" && <label>Confirm password<input required type="password" autoComplete="new-password" value={credentials.confirmPassword} onChange={e=>setCredentials({...credentials,confirmPassword:e.target.value})} style={{display:"block",width:"100%",padding:10}}/></label>}
            <button style={{background:authMode === "login" ? "linear-gradient(135deg,#ff512f,#f09819)" : "linear-gradient(135deg,#8e2de2,#4a00e0)",color:"white",border:0,borderRadius:12,padding:12,fontWeight:700,cursor:"pointer"}} type="submit" disabled={authBusy}>{authBusy ? "Please wait..." : authMode === "login" ? "Login" : "Register"}</button>
            <button type="button" style={{background:"#fff4ed",color:"#e65100",border:0,borderRadius:12,padding:12,fontWeight:600,cursor:"pointer"}} onClick={() => {setAuthMode(authMode === "login" ? "register" : "login");setAuthError("");setAuthMessage("");setCredentials({name:"",email:"",password:"",confirmPassword:""});}}>{authMode === "login" ? "New customer? Register" : "Already registered? Login"}</button>
          </form>
        </section>
      </div>}

      {showCheckout ? (
        <main style={{ maxWidth: "700px", margin: "40px auto", padding: "20px" }}>
          <Checkout
            cart={cart}
            totalPrice={totalPrice}
            totalItems={totalItems}
            customerName={user?.name || ""}
            customerEmail={user?.email || ""}
            token={user?.token || ""}
            onClose={closeCheckout}
            onBack={closeCheckout}
          />
        </main>
      ) : (
        <>
          <section className="hero" id="home">
            <div className="hero-content">
              <span className="hero-tag">🔥 Delicious food, just one click away</span>
              <h1>Hungry? <br />We deliver <span>happiness.</span></h1>
              <p>Explore delicious biryanis, pizzas, burgers, desserts and refreshing drinks from your favourite restaurants.</p>
              <a href="#menu" className="primary-button">Order Now →</a>
            </div>
            <div className="hero-image">
              <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1000" alt="Delicious food" />
              <div className="hero-offer">
                <strong>{foods.length}</strong>
                <span>Delicious dishes</span>
              </div>
            </div>
          </section>

          <section className="categories-section" id="categories">
            <div className="section-heading">
              <div>
                <span className="section-label">EXPLORE FOOD</span>
                <h2>Popular Categories</h2>
              </div>
            </div>

            <div className="category-list">
              {categories.map(item => (
                <button
                  key={item}
                  className={category === item ? "category-button active" : "category-button"}
                  onClick={() => {
                    setCategory(item);
                    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {({ All: "🍽️", Biryani: "🍛", Pizza: "🍕", Burger: "🍔", Desserts: "🍰", Drinks: "🥤", Snacks: "🍟" })[item] || "🍴"} {item}
                </button>
              ))}
            </div>
          </section>

          <section className="menu-section" id="menu">
            <div className="section-heading menu-heading">
              <div>
                <span className="section-label">FRESH & DELICIOUS</span>
                <h2>{category === "All" ? "Our Food Menu" : category}</h2>
                <p>{filteredFoods.length} food items available</p>
              </div>

              <div className="search-box">
                <span>🔍</span>
                <input
                  type="text"
                  placeholder="Search food or restaurant..."
                  value={search}
                  onChange={event => setSearch(event.target.value)}
                />
                {search && <button onClick={() => setSearch("")}>×</button>}
              </div>
            </div>

            {loading && <div className="status-message">Loading food items...</div>}

            {error && <div className="status-message">{error}</div>}

            {!loading && filteredFoods.length === 0 && (
              <div className="status-message">
                <span className="status-icon">🍽️</span>
                <h3>No food items found</h3>
                <p>Try another search or category.</p>
                <button className="primary-button" onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}>Show All Foods</button>
              </div>
            )}

            {!loading && (
              <div className="food-grid">
                {filteredFoods.map(food => {
                  const cartItem = cart.find(item => item.id === food.id);

                  return (
                    <article className="food-card" key={food.id}>
                      <div className="food-image">
                        <img
                          src={food.image}
                          alt={food.name}
                          loading="lazy"
                          onError={event => {
                            event.currentTarget.style.display = "none";
                          }}
                        />
                        <span className="food-category">{food.category}</span>
                        <span className="food-rating">⭐ {food.rating}</span>
                      </div>

                      <div className="food-details">
                        <h3>{food.name}</h3>
                        <p className="restaurant-name">📍 {food.restaurant}</p>

                        <div className="food-bottom">
                          <div className="food-price">
                            <span>Price</span>
                            <strong>₹{formatPrice(food.price)}</strong>
                          </div>

                          {cartItem ? (
                            <div className="quantity-control">
                              <button onClick={() => decreaseQuantity(food.id)}>−</button>
                              <span>{cartItem.quantity}</span>
                              <button onClick={() => increaseQuantity(food.id)}>+</button>
                            </div>
                          ) : (
                            <button className="add-button" onClick={() => addToCart(food)}>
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

          {totalItems > 0 && (
            <button className="floating-cart" onClick={() => setCartOpen(true)}>
              <span>🛒 {totalItems} item(s)</span>
              <strong>₹{formatPrice(totalPrice)}</strong>
              <span>View Cart →</span>
            </button>
          )}
        </>
      )}

      {cartOpen && !showCheckout && (
        <div className="cart-overlay" onClick={() => setCartOpen(false)}>
          <aside className="cart-sidebar" onClick={event => event.stopPropagation()}>
            <div className="cart-header">
              <div>
                <h2>🛒 Your Cart</h2>
                <p>{totalItems} item(s)</p>
              </div>
              <button className="close-button" onClick={() => setCartOpen(false)}>×</button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <span>🛒</span>
                <h3>Your cart is empty</h3>
                <p>Add your favourite food items.</p>
                <button className="primary-button" onClick={() => setCartOpen(false)}>Explore Menu</button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map(item => (
                    <div className="cart-item" key={item.id}>
                      {item.image ? <img src={item.image} alt={item.name} /> : <div>🍽️</div>}
                      <div className="cart-item-info">
                        <h4>{item.name}</h4>
                        <p>₹{formatPrice(item.price)} each</p>
                        <div className="quantity-control">
                          <button onClick={() => decreaseQuantity(item.id)}>−</button>
                          <span>{item.quantity}</span>
                          <button onClick={() => increaseQuantity(item.id)}>+</button>
                        </div>
                      </div>
                      <div className="cart-item-right">
                        <strong>₹{formatPrice(Number(item.price) * item.quantity)}</strong>
                        <button className="remove-button" onClick={() => removeFromCart(item.id)}>Remove</button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-footer">
                  <button className="clear-button" onClick={clearCart}>Clear Cart</button>
                  <div className="total-row">
                    <span>Total Amount</span>
                    <strong>₹{formatPrice(totalPrice)}</strong>
                  </div>
                  <button className="checkout-button" onClick={openCheckout}>Proceed to Checkout →</button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      <footer className="footer">
        <div>
          <h2>🍔 Foodie.</h2>
          <p>Delicious food delivered with love.</p>
        </div>
        <p>© {new Date().getFullYear()} Foodie. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
