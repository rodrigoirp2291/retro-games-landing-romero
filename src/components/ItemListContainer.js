import React from "react";
import "./ItemListContainer.css";

const ItemListContainer = ({ greeting }) => {
  return (
    <div className="item-list-container">
      <div className="container">
        <h1 className="greeting-title">{greeting}</h1>
        <p className="greeting-subtitle">
          🕹️ Revive la nostalgia de los videojuegos clásicos 🕹️
          <br />
          Consolas retro, juegos épicos y accesorios vintage te esperan
        </p>
        <div className="placeholder-content">
          <div className="product-placeholder retro-console">
            <div className="placeholder-img">
              <span className="product-icon">🎮</span>
            </div>
            <h3>CONSOLAS RETRO</h3>
            <p>Nintendo, Sega, Atari y más clásicos</p>
            <div className="price-tag">$$$</div>
          </div>
          <div className="product-placeholder retro-games">
            <div className="placeholder-img">
              <span className="product-icon">💿</span>
            </div>
            <h3>JUEGOS VINTAGE</h3>
            <p>Cartuchos y CDs de tus juegos favoritos</p>
            <div className="price-tag">$$</div>
          </div>
          <div className="product-placeholder retro-accessories">
            <div className="placeholder-img">
              <span className="product-icon">🕹️</span>
            </div>
            <h3>ACCESORIOS</h3>
            <p>Controles, cables y periféricos originales</p>
            <div className="price-tag">$</div>
          </div>
        </div>
        <div className="retro-banner">
          <span className="pixel-text">INSERT COIN TO CONTINUE...</span>
        </div>
      </div>
    </div>
  );
};

export default ItemListContainer;
