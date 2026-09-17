import React, { useState } from "react";
import "../app.css";
import TextField from "@mui/material/TextField";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import img5 from "/image/f7.png";

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px",
  },
};

export default function Booktable() {
  const [persons, setPersons] = useState("");

  return (
    <div id="bookTable" className="section-pad">
      <div className="container">
        <div className="book-table-grid">
          <div className="book-table-form">
            <h2>Book A Table</h2>
            <TextField sx={fieldSx} label="Your Name" variant="outlined" />
            <TextField sx={fieldSx} label="Phone Number" variant="outlined" />
            <TextField sx={fieldSx} label="Your Email" variant="outlined" />
            <Select
              sx={fieldSx}
              value={persons}
              onChange={(e) => setPersons(e.target.value)}
              displayEmpty
            >
              <MenuItem value="">
                <em style={{ color: "#6b6a6a" }}>How Many Persons?</em>
              </MenuItem>
              <MenuItem value={10}>One</MenuItem>
              <MenuItem value={20}>Two</MenuItem>
              <MenuItem value={30}>Three</MenuItem>
              <MenuItem value={"more"}>More than three</MenuItem>
            </Select>
            <input type="date" className="date-input" />
            <span className="btn btn-primary" style={{ width: "fit-content" }}>
              Book Now
            </span>
          </div>
          <div className="book-table-img">
            <img src={img5} alt="Book a table" />
          </div>
        </div>
      </div>
    </div>
  );
}
