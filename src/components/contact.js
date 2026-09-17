import React from "react";
import "../app.css";
import FacebookOutlinedIcon from "@mui/icons-material/FacebookOutlined";
import XIcon from "@mui/icons-material/X";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import PinterestIcon from "@mui/icons-material/Pinterest";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import MailIcon from "@mui/icons-material/Mail";

export default function Contact() {
  return (
    <div className="footer section-pad">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h2>Contact Us</h2>
            <p>
              <LocationOnIcon style={{ marginRight: "3px" }} fontSize="small" />{" "}
              Egypt
            </p>
            <p>
              <LocalPhoneIcon style={{ marginRight: "3px" }} fontSize="small" />{" "}
              +01 1234567890
            </p>
            <p>
              <MailIcon style={{ marginRight: "3px" }} fontSize="small" />{" "}
              hema@gmail.com
            </p>
          </div>
          <div className="footer-col" style={{ textAlign: "center" }}>
            <h2>Feane</h2>
            <p>
              Fast food made with real care — fresh prep, honest ingredients,
              and orders out the door while they're still hot.
            </p>
            <div className="footer-social">
              <FacebookOutlinedIcon className="icon" />
              <XIcon className="icon" />
              <LinkedInIcon className="icon" />
              <InstagramIcon className="icon" />
              <PinterestIcon className="icon" />
            </div>
            <p>© 2025 All Rights Reserved</p>
          </div>
          <div className="footer-col" style={{ textAlign: "right" }}>
            <h2>Opening Hours</h2>
            <p>Everyday</p>
            <p>10:00 AM – 10:00 PM</p>
          </div>
        </div>
      </div>
    </div>
  );
}
