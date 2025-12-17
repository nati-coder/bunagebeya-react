import React from "react";
import "../styles/header.css";

function Header() {
  return (
    <header>
      <div className="container">
        <a href="#" className="logo">BunaGebeya</a>
        <nav>
          <ul>
            <li><a href="#coffees">All Coffees</a></li>
            <li><a href="#guji">Guji</a></li>
            <li><a href="#harrar">Harrar</a></li>
            <li><a href="#yirgachefe">Yirgachefe</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
