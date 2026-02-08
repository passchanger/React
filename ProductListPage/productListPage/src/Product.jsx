import React from "react";
import "./Product.css";

export default function Product({ product }) {
  return (
    <div className="container">
      <div className="product-card">
        <img src={product.image} className="product-image" />
        <h2 className="product-name">{product.name}</h2>
        <p className="product-price">${product.price}</p>
      </div>
    </div>
  );
}
