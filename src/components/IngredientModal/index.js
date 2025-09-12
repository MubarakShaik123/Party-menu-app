import React from 'react';
import "./index.css"

function IngredientModal({ dish, onClose }) {
  if (!dish) return null;

  return (
    <div className="ingredient-modal-overlay">
      <div className="ingredient-modal">
        <h2>{dish.name}</h2>
        <p>{dish.description}</p>
        <ul>
          {dish.ingredients.map((ing, idx) => (
            <li key={idx}>
              {ing.name} - {ing.quantity}
            </li>
          ))}
        </ul>
        <button onClick={onClose} className="close-btn">Close</button>
      </div>
    </div>
  );
}

export default IngredientModal;
