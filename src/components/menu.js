import React, { useState } from "react";
import "../app.css";
import Menuitems from "./menuItems";
import img1 from "/image/f1.png";
import img2 from "/image/f2.png";
import img3 from "/image/f3.png";
import img4 from "/image/f4.png";
import img5 from "/image/f5.png";
import img6 from "/image/f6.png";
import img7 from "/image/f7.png";
import img8 from "/image/f8.png";
import img9 from "/image/f9.png";

const items = [
  {
    id: 1,
    img: img1,
    title: "Pizza",
    des: "Traditional Italian pizza topped with fresh tomato sauce, mozzarella cheese, and fresh basil leaves.",
    price: "$20",
  },
  {
    id: 2,
    img: img2,
    title: "Burger",
    des: "Juicy charbroiled beef patty with crisp lettuce, fresh tomatoes, signature sauce, and melted cheddar cheese.",
    price: "$15",
  },
  {
    id: 3,
    img: img3,
    title: "Pizza",
    des: "Loaded with crispy pepperoni slices, rich mozzarella cheese, and a light sprinkle of oregano.",
    price: "$17",
  },
  {
    id: 4,
    img: img4,
    title: "Pasta",
    des: "Fettuccine pasta tossed in a rich and creamy white sauce with sliced mushrooms and parmesan cheese.",
    price: "$15",
  },
  {
    id: 5,
    img: img5,
    title: "Fries",
    des: "Golden, crispy potato french fries served hot with ketchup and our special garlic dipping sauce.",
    price: "$10",
  },
  {
    id: 6,
    img: img6,
    title: "Pizza",
    des: "A special blend of four different cheeses (mozzarella, cheddar, parmesan, and blue cheese) for cheese lovers.",
    price: "$18",
  },
  {
    id: 7,
    img: img7,
    title: "Burger",
    des: "Crispy fried chicken fillet with special spices, fresh lettuce, mayonnaise, and pickles in a brioche bun.",
    price: "$12",
  },
  {
    id: 8,
    img: img8,
    title: "Burger",
    des: "Two smashed beef patties caramelized to perfection with American cheese and crispy onion strings.",
    price: "$14",
  },
  {
    id: 9,
    img: img9,
    title: "Pasta",
    des: "Traditional spaghetti pasta served with a savory minced beef Bolognese sauce and Italian herbs.",
    price: "$10",
  },
];

const categories = ["all", "Burger", "Pizza", "Pasta", "Fries"];

export default function Menu() {
  const [choose, setChoose] = useState("all");
  const filtered =
    choose === "all" ? items : items.filter((i) => i.title === choose);

  return (
    <div id="menuItems" className="menu-section section-pad">
      <div className="container">
        <div className="menu-heading">
          <h2>Our Menu</h2>
          <div className="menu-filters">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-chip ${choose === cat ? "active" : ""}`}
                onClick={() => setChoose(cat)}
              >
                {cat === "all" ? "All" : cat}
              </button>
            ))}
          </div>
        </div>
        <div className="menu-grid">
          {filtered.map((item) => (
            <Menuitems key={item.id} all={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
