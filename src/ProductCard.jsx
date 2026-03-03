import React from 'react';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="product-card" style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <button onClick={() => onAddToCart(product)}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;