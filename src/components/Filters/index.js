import React from 'react';
import "./index.css"

const categories = ["STARTER", "MAIN COURSE", "DESSERT", "SIDES"];

function Filters({
  activeCategory,
  onCategoryChange,
  searchTerm,
  onSearchChange,
  vegOnly,
  onVegOnlyChange,
}) {
  return (
    <div className="filters-container">
      <div className="category-tabs">
        {categories.map(cat => (
          <button
            key={cat}
            className={activeCategory === cat ? "active-tab" : ""}
            onClick={() => onCategoryChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <input
        type="text"
        placeholder="Search dishes..."
        value={searchTerm}
        onChange={e => onSearchChange(e.target.value)}
        className="search-bar"
      />
      <label className="veg-toggle">
        <input
          type="checkbox"
          checked={vegOnly}
          onChange={e => onVegOnlyChange(e.target.checked)}
        />
        Veg Only
      </label>
    </div>
  );
}

export default Filters;
