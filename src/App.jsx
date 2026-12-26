
import {
  lowToHigh,
  greaterThan45000,
  increasedPrice,
  namesStartingWithA,
  top3Expensive,
  priceLabels,
} from "./assets/Prodcut";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Product Management</h1>

      {/* 1. Low to High */}
      <h2>1. Products Low to High</h2>
      {lowToHigh.map((p) => (
        <p key={p.id}>
          {p.name} - Rs. {p.price}
        </p>
      ))}

      <hr />

      {/* 2. Greater than 45000 */}
      <h2>2. Price Greater Than 45000 (High to Low)</h2>
      {greaterThan45000.map((p) => (
        <p key={p.id}>
          {p.name} - Rs. {p.price}
        </p>
      ))}

      <hr />

      {/* 3. Increase Price by 10% */}
      <h2>3. Price Increased by 10%</h2>
      {increasedPrice.map((p) => (
        <p key={p.id}>
          {p.name} - Rs. {p.price}
        </p>
      ))}

      <hr />

      {/* 4. Names Starting with A */}
      <h2>4. Names Starting with A</h2>
      {namesStartingWithA.map((p) => (
        <p key={p.id}>
          {p.name} - Rs. {p.price}
        </p>
      ))}

      <hr />

      {/* 5. Top 3 Expensive */}
      <h2>5. Top 3 Most Expensive Products</h2>
      {top3Expensive.map((p) => (
        <p key={p.id}>
          {p.name} - Rs. {p.price}
        </p>
      ))}

      <hr />

      {/* 6. Average Price Labels */}
      <h2>6. Below Average / Above Average</h2>
      {priceLabels.map((p) => (
        <p key={p.id}>
          {p.name} - Rs. {p.price} -
          <strong> {p.label}</strong>
        </p>
      ))}
    </div>
  );
}

export default App;
