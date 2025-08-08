import React from 'react';

function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Welcome to <span className="highlight">Tastywala</span> & Enjoy Delicious Food</h1>
        <div className="hero-buttons">
          <button className="reserve">Reserve Table</button>
          <button className="order">Order Online</button>
        </div>
        <div className="delivery-info">
          <span>🚚 Free Delivery</span>
          <span>⏱ Delivery in 30 mins</span>
        </div>
      </div>
      <div className="hero-placeholder">
        <div className="placeholder-box">[ Dish Image ]</div>
      </div>
    </section>
  );
}

export default HeroSection;
