import React from "react";
import "./app.css";
import { useState } from "react";
import Start from "./components/start";
import Topmenu from "./components/topmenu";
import Menu from "./components/menu";
import About from "./components/about";
import Customer from "./components/customer";
import Booktable from "./components/bookTable";
import Contact from "./components/contact";

export default function App() {
  return (
    <>
      <Start />
      <Topmenu />
      <Menu />
      <About />
      <Booktable />
      <Customer />
      <Contact />
    </>
  );
}
