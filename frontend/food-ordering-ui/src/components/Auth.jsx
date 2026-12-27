
import { useState } from "react";
import "../styles/Auth.css";

export default function Auth({ onLogin }) {
  const [login, setLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function submit(e) {
    e.preventDefault();

    try {
      const response = await fetch(
        `http://localhost:8081/api/auth/${login ? "login" : "register"}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            login ? { email, password } : { name, email, password }
          )
        }
      );

      const result = await response.text();

      if (!response.ok) {
        setMessage(result || "Authentication failed");
        return;
      }

      if (login) {
        onLogin();
      } else {
        setLogin(true);
        setPassword("");
        setMessage("Registration successful. Please login.");
      }
    } catch {
      setMessage("Backend connection failed");
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>🍔 Foodie</h1>
        <p>Online Food Ordering System</p>
        <h2>{login ? "Customer Login" : "Customer Registration"}</h2>

        <form onSubmit={submit}>
          {!login && (
            <input
              placeholder="Full Name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          <button type="submit">
            {login ? "Login" : "Register"}
          </button>
        </form>

        <p>{message}</p>

        <button
          className="switch-button"
          onClick={() => {
            setLogin(!login);
            setMessage("");
          }}
        >
          {login ? "Create Account" : "Already have an account? Login"}
        </button>
      </div>
    </div>
  );
}
