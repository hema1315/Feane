import React from "react";
import "../app.css";
import o1 from "/image/o1.jpg";
import o2 from "/image/o2.jpg";

export default function Topmenu() {
  return (
    <div className="offers">
      <div className="container">
        <div className="offers-grid">
          <div className="offer-card">
            <img src={o1} alt="Tasty Thursdays" />
            <div>
              <div className="offer-title">Tasty Thursdays</div>
              <div className="offer-percent">
                20% <span>Off</span>
              </div>
              <span className="offer-cta">Order Now</span>
            </div>
          </div>
          <div className="offer-card">
            <img src={o2} alt="Pizza Days" />
            <div>
              <div className="offer-title">Pizza Days</div>
              <div className="offer-percent">
                15% <span>Off</span>
              </div>
              <span className="offer-cta">Order Now</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
