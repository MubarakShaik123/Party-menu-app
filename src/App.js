import React, { useState } from 'react';
import { dishes } from './context/mockDishes';
import Filters from './components/Filters';
import DishList from './components/DishList';
import IngredientModal from './components/IngredientModal';
import './App.css';
function App() {
  const [selectedCategory, setSelectedCategory] = useState("STARTER");
  const [searchTerm, setSearchTerm] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentDish, setCurrentDish] = useState(null);

  // Filter dishes based on criteria
 
  const filteredDishes = dishes.filter(dish => {
    return (
      dish.mealType === selectedCategory &&
      dish.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (!vegOnly || dish.type === "VEG")
    );
  });

  const handleAddDish = id => {
    setSelectedDishes(prev => [...prev, id]);
  };

  const handleRemoveDish = id => {
    setSelectedDishes(prev => prev.filter(dishId => dishId !== id));
  };

  const handleViewIngredients = dish => {
    setCurrentDish(dish);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentDish(null);
  };

  return (
    <div className="app-container">
      <h1>Party Menu Selection App</h1>

      <Filters
        activeCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        vegOnly={vegOnly}
        onVegOnlyChange={setVegOnly}
      />

      <DishList
        dishes={filteredDishes}
        onAddDish={handleAddDish}
        onRemoveDish={handleRemoveDish}
        selectedDishes={selectedDishes}
        onViewIngredients={handleViewIngredients}
      />

      <div className="selected-dishes-summary">
        <h2>Selected Dishes</h2>
        <ul>
          {selectedDishes.map(id => {
            const dish = dishes.find(d => d.id === id);
            return <li key={id}>{dish ? dish.name : "Unknown Dish"}</li>;
          })}
        </ul>
      </div>

      {isModalOpen && (
        <IngredientModal dish={currentDish} onClose={handleCloseModal} />
      )}
    </div>
  );
}

export default App;
