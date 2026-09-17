import React from "react";
import "../app.css";
import aboutImg from "/image/about-img.png";

export default function About() {
  return (
    <div className="about section-pad" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-img">
            <img src={aboutImg} alt="About Feane" />
          </div>
          <div className="about-copy">
            <h2>We Are Feane</h2>
            <p>
              We started Feane with one idea: fast food doesn't have to mean
              rushed quality. Every order is prepped fresh, cooked to order, and
              out the door while it's still hot.
            </p>
            <span className="btn btn-primary">Read More</span>
          </div>
        </div>
      </div>
    </div>
  );
}
