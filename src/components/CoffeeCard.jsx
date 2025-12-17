import { useState } from "react";
import { useCart } from "../context/CartContext";

const CoffeeCard = ({ coffee }) => {
  const [unit, setUnit] = useState("kg");
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  const price = coffee.prices[unit];
  const total = (price * qty).toFixed(2);

  return (
    <div className="coffee-card">
      <div
        className="coffee-image"
        style={{ backgroundImage: `url(${coffee.image})` }}
      />

      <h3>{coffee.name}</h3>
      <p>{coffee.region}</p>

      <div className="units">
        {Object.keys(coffee.prices).map(u => (
          <button
            key={u}
            className={unit === u ? "active" : ""}
            onClick={() => setUnit(u)}
          >
            {u}
          </button>
        ))}
      </div>

      <input
        type="number"
        min="1"
        value={qty}
        onChange={e => setQty(+e.target.value)}
      />

      <p>Total: Birr {total}</p>

      <button onClick={() => addToCart(coffee, unit, qty)}>
        Add to Cart
      </button>
    </div>
  );
};

export default CoffeeCard;
