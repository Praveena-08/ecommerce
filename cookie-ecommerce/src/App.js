import React, { useEffect, useMemo, useState } from "react";
import "./App.css";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  
  
  
  const [showCart, setShowCart] = useState(false);

  // Auth
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  // Cart [{id, name, price, image, qty}]
  const [cart, setCart] = useState([]);

  // ---- Products (your list) ----
  const cookies = [
  { id: 1, name: "Chocolate Chip Classic", price: 12, image: "/images/chocolate_chip.jpg" },
  { id: 2, name: "Double Chocolate Delight", price: 14, image: "/images/double_chocolate.jpg" },
  { id: 3, name: "Oatmeal Raisin Supreme", price: 11, image: "/images/oatmeal_raisin.jpg" },
  { id: 4, name: "Sugar Cookie Bliss", price: 10, image: "/images/sugar_cookie.jpg" },
  { id: 5, name: "Peanut Butter Dream", price: 13, image: "/images/peanut_butter.jpg" },
  { id: 6, name: "Snickerdoodle Wonder", price: 12, image: "/images/snickerdoodle.jpg" },
  { id: 7, name: "White Chocolate Macadamia", price: 15, image: "/images/white_chocolate.jpg" },
  { id: 8, name: "Red Velvet Crinkle", price: 14, image: "/images/red_velvet.jpg" },
  { id: 9, name: "Lemon Zest Fresh", price: 11, image: "/images/lemon_zest.jpg" },
  { id: 10, name: "Coconut Paradise", price: 13, image: "/images/coconut.jpg" },
  { id: 11, name: "Mint Chocolate Chip", price: 14, image: "/images/mint_chocolate.jpg" },
  { id: 12, name: "Caramel Swirl Magic", price: 15, image: "/images/caramel_swirl.jpeg" }
];


  // ---- Explore quantity controls (per product) ----
  const [quantities, setQuantities] = useState({});
  const setQty = (id, q) =>
    setQuantities((prev) => ({ ...prev, [id]: Math.max(1, q) }));
  const getQty = (id) => quantities[id] ?? 1;

  // ---- Helpers ----
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const cartCount = cart.reduce((sum, it) => sum + it.qty, 0);
  const cartTotal = cart.reduce((sum, it) => sum + it.price * it.qty, 0);

  // ---- Persistence: ONLY when logged in ----
  useEffect(() => {
    const flag = localStorage.getItem("sdb_isLoggedIn") === "true";
    setIsLoggedIn(flag);
    if (flag) {
      const saved = localStorage.getItem("sdb_cart");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) setCart(parsed);
        } catch {}
      }
    }
  }, []);

  useEffect(() => {
    if (isLoggedIn) {
      localStorage.setItem("sdb_cart", JSON.stringify(cart));
    }
  }, [cart, isLoggedIn]);

  const handleLogin = (email, password) => {
    // dummy login
    setIsLoggedIn(true);
    localStorage.setItem("sdb_isLoggedIn", "true");
    setShowLogin(false);
    // Save current cart upon login so it persists on refresh
    localStorage.setItem("sdb_cart", JSON.stringify(cart));
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem("sdb_isLoggedIn");
    localStorage.removeItem("sdb_cart");
    // Keep current cart in memory, but it won't persist on refresh anymore
  };

  // ---- Cart ops ----
  const addToCart = (product, qty = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex((p) => p.id === product.id);
      if (idx !== -1) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + qty };
        return copy;
      }
      return [...prev, { ...product, qty }];
    });
  };
  const updateCartQty = (id, qty) => {
    setCart((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, qty: Math.max(1, qty) } : p))
        .filter((p) => p.qty > 0)
    );
  };
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };
  const clearCart = () => setCart([]);

  // ---- Floating cookies (subtle) ----
  const floatingCookies = useMemo(
    () =>
      Array.from({ length: 12 }).map((_, i) => ({
        id: i,
        emoji: ["🍪", "🍫", "🥜", "✨", "🧈", "🍯", "🍋"][i % 7],
        left: `${(i * 8 + 7) % 100}vw`,
        size: 18 + ((i * 13) % 24), // 18–42px
        duration: 22 + (i % 8) * 3, // 22–43s
        delay: (i % 10) * 1.1,
      })),
    []
  );

  return (
    <div className="app">
      {/* Background animation (subtle) */}
      <div className="cookie-bg" aria-hidden="true">
        {floatingCookies.map((c) => (
          <span
            key={c.id}
            className="cookie-float"
            style={{
              left: c.left,
              fontSize: `${c.size}px`,
              animationDuration: `${c.duration}s`,
              animationDelay: `${c.delay}s`,
            }}
          >
            {c.emoji}
          </span>
        ))}
      </div>

      {/* Navbar */}
      <header className="navbar">
        <div className="brand" onClick={() => scrollTo("home")}>
          🍪 Sweet Dreams Bakery
        </div>
        <nav className="nav">
          <button onClick={() => { setActiveSection("home"); scrollTo("home"); }}>
            Home
          </button>
          <button onClick={() => { setActiveSection("about"); scrollTo("about"); }}>
            About
          </button>
          <button onClick={() => { setActiveSection("explore"); scrollTo("explore"); }}>
            Explore
          </button>
          <button onClick={() => { setActiveSection("offers"); scrollTo("offers"); }}>
            Offers
          </button>
          <button onClick={() => { setActiveSection("contact"); scrollTo("contact"); }}>
            Contact
          </button>
        </nav>

        <div className="nav-right">
          <div className="cart-chip" onClick={() => setShowCart(true)} title="Open Cart">
            🛒 <span>{cartCount}</span>
            <strong>${cartTotal.toFixed(2)}</strong>
          </div>

          {!isLoggedIn ? (
            <button className="btn-primary small" onClick={() => setShowLogin(true)}>
              Login
            </button>
          ) : (
            <button className="btn-outline small" onClick={handleLogout}>
              Logout
            </button>
          )}
        </div>
      </header>
      

      <main>
        {/* HOME */}
        <section id="home" className="section home">
          <div className="hero">
            <h1 className="hero-title">
              Welcome to <span>Sweet Dreams Bakery</span>
            </h1>
            <p className="hero-sub">
              Freshly baked happiness—crafted with love, delivered with care.
            </p>
          </div>

          <div className="hero-gallery">
            <div className="hero-img-wrap">
              <img src="/images/cookies1.jpg" alt="Cookie 1" />
            </div>
            <div className="hero-img-wrap">
              <img src="/images/cookies2.jpg" alt="Cookie 2" />
            </div>
            <div className="hero-img-wrap">
              <img src="/images/cookies3.jpg" alt="Cookie 3" />
            </div>
            <div className="hero-img-wrap">
              <img src="/images/cookies4.jpg" alt="Cookie 4" />
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section about">
          <div className="about-top">
            <div className="about-image">
              <img src="/images/about.jpg" alt="Our Bakery" />
            </div>
            <div className="about-text">
              <h2>About Us</h2>
              <p>
                At Sweet Dreams Bakery, we believe every cookie should tell a
                story—of warmth, family, and unforgettable taste. We handpick
                premium ingredients, bake in small batches, and keep everything
                freshly made daily.
              </p>
              <p>
                From classic chocolate chip to decadent red velvet, our cookies
                are crafted for joy. Whether you’re celebrating a milestone or
                craving a cozy treat, we’re here to make it special—one cookie
                at a time.
              </p>
            </div>
          </div>

          <div className="about-features">
            <div className="feature-card">
              <div className="feature-icon">🥛</div>
              <h3>Premium Ingredients</h3>
              <p>Real butter, free-range eggs, pure vanilla, zero shortcuts.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔥</div>
              <h3>Fresh Daily</h3>
              <p>Small batches for perfect texture—crispy edges, chewy centers.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🍯</div>
              <h3>Unforgettable Taste</h3>
              <p>Balanced sweetness, deep flavor, melt-in-your-mouth goodness.</p>
            </div>
          </div>
        </section>

        {/* EXPLORE */}
<section id="explore" className="section explore">
  <div className="explore-header">
    <h2>Explore Our Cookies</h2>
    <p className="muted">
      Click a cookie, adjust quantity, and add it to your cart.
    </p>
  </div>

  <div className="explore-grid">
    {cookies.map((c) => (
      <div key={c.id} className="cookie-card">
        {/* <-- Replace this emoji div with actual image --> */}
        <div className="cookie-img-wrap">
          <img
            src={c.image}          // Use your path from cookies array
            alt={c.name}
            className="cookie-img"
          />
        </div>

        <h4 className="cookie-name">{c.name}</h4>
        <div className="cookie-price">${c.price}</div>

        <div className="qty-row">
          <button
            className="qty-btn"
            onClick={() => setQty(c.id, getQty(c.id) - 1)}
          >
            −
          </button>
          <input
            className="qty-input"
            type="number"
            min="1"
            value={getQty(c.id)}
            onChange={(e) =>
              setQty(c.id, parseInt(e.target.value || 1, 10))
            }
          />
          <button
            className="qty-btn"
            onClick={() => setQty(c.id, getQty(c.id) + 1)}
          >
            +
          </button>
        </div>

        <button
          className="btn-primary full"
          onClick={() => addToCart(c, getQty(c.id))}
        >
          Add to Cart
        </button>
      </div>
    ))}
  </div>
</section>


        {/* OFFERS */}
        <section id="offers" className="section offers">
          <h2>Special Offers</h2>
          <div className="offer-grid">
            <div className="offer-card">
              <div className="offer-badge">20% OFF</div>
              <h3>Buy 2 Dozen, Save Big</h3>
              <p>Perfect for parties, offices, and weekend treats.</p>
              <button className="btn-primary">Apply Deal</button>
            </div>
            <div className="offer-card">
              <div className="offer-badge green">FREE</div>
              <h3>Free Delivery</h3>
              <p>On orders above $40 within the city limits.</p>
              <button className="btn-primary">Check Eligibility</button>
            </div>
            <div className="offer-card">
              <div className="offer-badge purple">BUNDLE</div>
              <h3>Flavor Sampler</h3>
              <p>Pick any 6 flavors—try something new today!</p>
              <button className="btn-primary">Build Bundle</button>
            </div>
          </div>

          <details className="coupon">
            <summary>Have a coupon? Click to reveal a surprise!</summary>
            <div className="coupon-reveal">
              Use code <strong>SWEET20</strong> at checkout for an extra 5% off
              today 🍪
            </div>
          </details>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section contact">
          <h2>Contact Us</h2>
          <div className="contact-grid">
            <div className="contact-card">
              <div className="contact-icon">📞</div>
              <p>+1 (555) 123-4567</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">📧</div>
              <p>hello@sweetdreams.com</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">📍</div>
              <p>123 Baker Street, Sweet City</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">🕒</div>
              <p>Mon–Sat: 8am–8pm</p>
            </div>
          </div>

          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thanks! We’ll get back to you soon.");
              e.currentTarget.reset();
            }}
          >
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea rows="5" placeholder="Your Message" required />
            <button type="submit" className="btn-primary">
              Send Message
            </button>
          </form>
        </section>
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} Sweet Dreams Bakery — Baked with ❤️
      </footer>

      {/* Cart Drawer */}
      {showCart && (
        <div className="drawer-backdrop" onClick={() => setShowCart(false)}>
          <aside className="drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head">
              <h3>🛒 Your Cart</h3>
              <button className="icon-btn" onClick={() => setShowCart(false)}>
                ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="muted">Your cart is empty.</p>
            ) : (
              <div className="cart-list">
                {cart.map((item) => (
                  <div key={item.id} className="cart-row">
                    <div className="cart-left">
                      <div className="cart-img-wrap">
                        <img src={item.image} alt={item.name} calssName="cart-img" />
                      </div>
                      <div>
                        <div className="cart-name">{item.name}</div>
                        <div className="cart-price">${item.price}</div>
                      </div>
                    </div>
                    <div className="cart-right">
                      <div className="qty-row tight">
                        <button
                          className="qty-btn"
                          onClick={() => updateCartQty(item.id, item.qty - 1)}
                        >
                          −
                        </button>
                        <input
                          className="qty-input"
                          type="number"
                          min="1"
                          value={item.qty}
                          onChange={(e) =>
                            updateCartQty(
                              item.id,
                              Math.max(1, parseInt(e.target.value || 1, 10))
                            )
                          }
                        />
                        <button
                          className="qty-btn"
                          onClick={() => updateCartQty(item.id, item.qty + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        className="icon-btn danger"
                        onClick={() => removeFromCart(item.id)}
                        title="Remove item"
                      >
                        🗑
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="drawer-foot">
              <div className="totals">
                <div>
                  <span className="muted">Items:</span> <strong>{cartCount}</strong>
                </div>
                <div>
                  <span className="muted">Total:</span>{" "}
                  <strong>${cartTotal.toFixed(2)}</strong>
                </div>
              </div>
              <div className="drawer-actions">
                <button className="btn-outline" onClick={clearCart}>
                  Clear
                </button>
                {!isLoggedIn ? (
                  <button className="btn-primary" onClick={() => setShowLogin(true)}>
                    Login to Save
                  </button>
                ) : (
                  <button
                    className="btn-primary"
                    onClick={() => alert("Checkout not implemented in demo")}
                  >
                    Checkout
                  </button>
                )}
              </div>
              {!isLoggedIn && (
                <p className="tiny muted">
                  Note: Cart will reset on refresh until you log in.
                </p>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* Login Modal */}
      {showLogin && (
        <div className="modal-backdrop" onClick={() => setShowLogin(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Login</h3>
            <LoginForm
              onSubmit={(email, pass) => handleLogin(email, pass)}
              onCancel={() => setShowLogin(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function LoginForm({ onSubmit, onCancel }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  return (
    <form
      className="login-form"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(email, pass);
      }}
    >
      <label>Email</label>
      <input
        type="email"
        required
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <label>Password</label>
      <input
        type="password"
        required
        placeholder="••••••••"
        value={pass}
        onChange={(e) => setPass(e.target.value)}
      />
      <div className="login-actions">
        <button type="button" className="btn-outline" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn-primary">
          Login
        </button>
      </div>
      <p className="tiny muted">
        Demo login: any email/password works. Cart persists on refresh only when
        logged in.
      </p>
    </form>
  );
}
