import React, { useState } from "react";
import "../app.css";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

export default function Start() {
  const [open, setOpen] = useState(false);

  return (
    <div className="hero" id="start">
      <div className="nav-wrap">
        <div className="container">
          <div className="nav">
            <a href="#start" className="nav-logo">
              Feane
            </a>
            <ul className="nav-links">
              <li>
                <a href="#start">Home</a>
              </li>
              <li>
                <a href="#menuItems">Menu</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#bookTable">Book Table</a>
              </li>
            </ul>
            <div className="nav-actions">
              <span className="btn btn-primary">Order Online</span>
              <button className="nav-toggle" onClick={() => setOpen(!open)}>
                {open ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>
          </div>
          <div className={`nav-mobile-panel ${open ? "open" : ""}`}>
            <a href="#start" onClick={() => setOpen(false)}>
              Home
            </a>
            <a href="#menuItems" onClick={() => setOpen(false)}>
              Menu
            </a>
            <a href="#about" onClick={() => setOpen(false)}>
              About
            </a>
            <a href="#bookTable" onClick={() => setOpen(false)}>
              Book Table
            </a>
            <span className="btn btn-primary">Order Online</span>
          </div>
        </div>
      </div>

      <div className="hero-bg" />
      <div className="container">
        <div className="hero-content">
          <h1>Fast food, made to actually taste good.</h1>
          <p>
            Fresh ingredients, quick hands, and recipes worth coming back for.
            Order online or book a table and taste the difference.
          </p>
          <span className="btn btn-primary">Order Now</span>
        </div>
      </div>
    </div>
  );
}
