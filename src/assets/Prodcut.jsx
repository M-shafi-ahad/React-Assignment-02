


const products = [
  { id: 1, name: "iPhone 15", price: 180000 },
  { id: 2, name: "Samsung Galaxy S24", price: 165000 },
  { id: 3, name: "AirPods Pro", price: 65000 },
  { id: 4, name: "Apple Watch SE", price: 85000 },
  { id: 5, name: "Dell Laptop", price: 140000 },
  { id: 6, name: "HP Monitor", price: 35000 },
  { id: 7, name: "Asus Keyboard", price: 12000 },
  { id: 8, name: "Sony Headphones", price: 45000 },
  { id: 9, name: "Acer Laptop", price: 110000 },
  { id: 10, name: "Logitech Mouse", price: 8000 },
  { id: 11, name: "Apple iPad", price: 95000 },
  { id: 12, name: "Samsung Tablet", price: 55000 },
];

// 1. Low to High
export const lowToHigh = [...products].sort(
  (a, b) => a.price - b.price
);

// 2. Price greater than 45000 (High to Low)
export const greaterThan45000 = products
  .filter((p) => p.price > 45000)
  .sort((a, b) => b.price - a.price);

// 3. Increase price by 10%
export const increasedPrice = products.map((p) => ({
  ...p,
  price: p.price * 1.10,
}));

// 4. Names starting with A or a
export const namesStartingWithA = products.filter(
  (p) => p.name.toLowerCase().startsWith("a")
);

// 5. Top 3 expensive products
export const top3Expensive = [...products]
  .sort((a, b) => b.price - a.price)
  .slice(0, 3);

// 6. Below Average or Above Average
const averagePrice =
  products.reduce((total, p) => total + p.price, 0) /
  products.length;

export const priceLabels = products.map((p) => ({
  ...p,
  label:
    p.price < averagePrice
      ? "Below Average"
      : "Above Average",
}));

