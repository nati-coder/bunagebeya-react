import React from "react";
import "../styles/filters.css";

function Filters() {
  return (
    <div className="filters">
      <label>
        Sort by:
        <select>
          <option value="name">Name</option>
          <option value="price">Price</option>
        </select>
      </label>
    </div>
  );
}

export default Filters;
