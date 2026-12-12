
import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <h1>Fresh Groceries Delivered to Your Door</h1>
          <p>
            Shop fresh fruits, vegetables and daily essentials
            at affordable prices.
          </p>
          <Link to="/products" className="shop-btn">
            Shop Now
          </Link>
        </div>

        <div className="hero-image">
          <img src="/Assets/bannerimage.png" alt="AEGON groceries" />
        </div>
      </section>
    </main>
  );
}

export default Home;
