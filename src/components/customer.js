import React from "react";
import "../app.css";
import img1 from "/image/2.jpg";
import img2 from "/image/me.jpg";

const testimonials = [
  {
    id: 1,
    text: "Consistently one of the fastest orders I've gotten, and it still tastes like it was made to order, Yeah Mr. White, Yeah science.",
    name: "Jesse Pinkman",
    place: "Albuquerque",
    img: img1,
  },
  {
    id: 2,
    text: "Good portions, good prices, and the staff actually remembers regulars. That's rare these days.",
    name: "Ibrahim Mahmoud",
    place: "Alexandria",
    img: img2,
  },
];

export default function Customer() {
  return (
    <div className="section-pad">
      <div className="container">
        <div className="customers-heading">
          <h2>What Says Our Customers</h2>
        </div>
        <div className="customers-grid">
          {testimonials.map((t) => (
            <div className="testimonial-card" key={t.id}>
              <span className="testimonial-quote">"</span>
              <p className="text">{t.text}</p>
              <div className="testimonial-person">
                <img src={t.img} alt={t.name} />
                <div>
                  <h4>{t.name}</h4>
                  <span>{t.place}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
