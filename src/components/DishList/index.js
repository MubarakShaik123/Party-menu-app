import React from 'react';
import DishCard from '../DishCard';
import "./index.css"

function DishList({
  dishes,
  onAddDish,
  onRemoveDish,
  selectedDishes,
  onViewIngredients,
}) {
  return (
    <div className="dish-list">
      {dishes.length === 0 ? (
        <p>No dishes match your criteria.</p>
      ) : (
        dishes.map(dish => (
          <DishCard
            key={dish.id}
            dish={dish}
            isSelected={selectedDishes.includes(dish.id)}
            onAddDish={onAddDish}
            onRemoveDish={onRemoveDish}
            onViewIngredients={onViewIngredients}
          />
        ))
      )}
    </div>
  );
}

export default DishList;
