import React from "react";
import CartWidget from "./CartWidget";
import "./NavBar.css";

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo de la tienda */}
        <div className="navbar-logo">
          <span className="logo-icon">🕹️</span>
          <h2>RETRO GAMES</h2>
          <span className="logo-subtitle">STORE</span>
        </div>

        {/* Enlaces de navegación */}
        <ul className="navbar-menu">
          <li className="navbar-item">
            <a href="#inicio" className="navbar-link">
              🏠 Inicio
            </a>
          </li>
          <li className="navbar-item">
            <a href="#productos" className="navbar-link">
              🎮 Consolas
            </a>
          </li>
          <li className="navbar-item">
            <a href="#categorias" className="navbar-link">
              💿 Juegos
            </a>
          </li>
          <li className="navbar-item">
            <a href="#accesorios" className="navbar-link">
              🎯 Accesorios
            </a>
          </li>
          <li className="navbar-item">
            <a href="#contacto" className="navbar-link">
              📞 Contacto
            </a>
          </li>
        </ul>

        {/* Widget del carrito */}
        <CartWidget />
      </div>
    </nav>
  );
};

export default NavBar;
