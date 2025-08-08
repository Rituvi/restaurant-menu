import React from 'react';
import menu from './data';

function PopularDishes() {
  return (
    <section className="popular-section">
      <h2>Our Popular Dishes</h2>
      <div className="dish-cards">
        {menu.map(dish => (
          <div className="dish-card" key={dish.id}>
            <div className="placeholder-image">[ Image ]</div>
            <h3>{dish.name}</h3>
            <p>{dish.cal} Cal | {dish.temp}°C</p>
            <p>⭐ {dish.rating} ({dish.reviews} Reviews)</p>
            <button className="order">Order Now</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PopularDishes;
