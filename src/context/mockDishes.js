// src/data/mockDishes.js
export const dishes = [
  {
    id: 1,
    name: "Kadhai Paneer",
    description: "Paneer cubes in spicy onion gravy with onions and capsicum cubes.",
    image: "https://placehold.co/300x200/F7D0B3/422402?text=Kadhai+Paneer",
    mealType: "MAIN COURSE",
    type: "VEG",
    ingredients: [
      { name: "Paneer", quantity: "200g" },
      { name: "Onion", quantity: "2 large" },
      { name: "Capsicum", quantity: "1 large" },
      { name: "Tomato Puree", quantity: "1 cup" },
    ],
  },
  {
    id: 2,
    name: "Chicken Tikka",
    description: "Marinated chicken bites cooked in a tandoor oven.",
    image: "https://placehold.co/300x200/FFD6C0/522412?text=Chicken+Tikka",
    mealType: "STARTER",
    type: "NON-VEG",
    ingredients: [
      { name: "Chicken", quantity: "250g" },
      { name: "Yogurt", quantity: "1 cup" },
      { name: "Spices", quantity: "Assorted" },
    ],
  },
  {
    id: 3,
    name: "Gulab Jamun",
    description: "Sweet milk dumplings soaked in syrup.",
    image: "https://placehold.co/300x200/F7D0B3/422402?text=Gulab+Jamun",
    mealType: "DESSERT",
    type: "VEG",
    ingredients: [
      { name: "Milk Powder", quantity: "100g" },
      { name: "Sugar Syrup", quantity: "200ml" },
      { name: "Flour", quantity: "50g" },
    ],
  },
  // ...add more dishes as needed
];
