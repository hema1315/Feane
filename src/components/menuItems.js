import React from "react";
import "../app.css";
import DeliveryDiningIcon from "@mui/icons-material/DeliveryDining";

export default function Menuitems({ all }) {
  return (
    <div className="menu-card">
      <div className="menu-card-img">
        <img src={all.img} alt={all.title} />
      </div>
      <div className="menu-card-body">
        <h3>{all.title}</h3>
        <p>{all.des}</p>
        <div className="menu-card-footer">
          <span className="price">{all.price}</span>
          <div className="deliver-btn">
            <DeliveryDiningIcon fontSize="small" />
          </div>
        </div>
      </div>
    </div>
  );
}
