import React from 'react';

function MenuItem({ item }) {
  return (
    <div className="menu-item">
      <span>{item.name}</span>
      <span>${item.price.toFixed(2)}</span>
    </div>
  );
}

export default MenuItem;
