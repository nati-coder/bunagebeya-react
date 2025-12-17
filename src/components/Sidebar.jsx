import React from "react";
import "../styles/styles.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <ul>
        <li>Dashboard</li>
        <li>Products</li>
        <li>Orders</li>
        <li>Settings</li>
      </ul>
    </aside>
  );
}

export default Sidebar;
