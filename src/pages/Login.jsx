
import React, { useState } from "react";
import "./Login.css";

function Login({ onClose }) {
  const [isRegister, setIsRegister] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    alert(
      isRegister
        ? "Registration successful! (Demo only)"
        : "Login successful! (Demo only)"
    );
  }

  return (
    <section className="login-page">
      <div className="login-card">
        <button className="login-close" onClick={onClose}>
          ×
        </button>

        <h2>Welcome to AEGON<span>.</span></h2>

        <p>
          {isRegister
            ? "Create your account"
            : "Login to your account"}
        </p>

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <input
              type="text"
              placeholder="Full Name"
              required
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            required
          />

          <input
            type="password"
            placeholder="Password"
            minLength="6"
            required
          />

          {isRegister && (
            <input
              type="password"
              placeholder="Confirm Password"
              minLength="6"
              required
            />
          )}

          <button type="submit" className="login-submit">
            {isRegister ? "Create Account" : "Login"}
          </button>
        </form>

        <div className="login-switch">
          {isRegister
            ? "Already have an account? "
            : "Don't have an account? "}

          <button
            onClick={() => setIsRegister(!isRegister)}
          >
            {isRegister ? "Login" : "Register"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default Login;
