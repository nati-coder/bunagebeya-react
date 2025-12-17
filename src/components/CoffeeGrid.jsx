import CoffeeCard from "./CoffeeCard";
import coffees from "../data/coffees";

const CoffeeGrid = () => {
  return (
    <section className="coffee-grid">
      {coffees.map(coffee => (
        <CoffeeCard key={coffee.id} coffee={coffee} />
      ))}
    </section>
  );
};

export default CoffeeGrid;
