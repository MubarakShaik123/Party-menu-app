import React from 'react';
import "./index.css"

function DishCard({
  dish,
  isSelected,
  onAddDish,
  onRemoveDish,
  onViewIngredients,
}) {
  return (
    <div className="dish-card">
      <img src={dish.image} alt={dish.name} className="dish-img" />
      <h3>{dish.name}</h3>
      <p>{dish.description}</p>
      <div>
        <span className={`dish-type ${dish.type}`}>
          {dish.type}
        </span>
        <span className="dish-meal-type">{dish.mealType}</span>
      </div>
      <button
        onClick={() => isSelected ? onRemoveDish(dish.id) : onAddDish(dish.id)}
        className={isSelected ? "remove-btn" : "add-btn"}
      >
        {isSelected ? "Remove" : "Add"}
      </button>
      <button
        onClick={() => onViewIngredients(dish)}
        className="ingredients-btn"
      >
        Ingredients
      </button>
    </div>
  );
}

export default DishCard;
