import { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import "./App.css";
import Home from "./Components/Home/Home";
import Contact from "./Components/Contact/Contact";
import Header from "./Components/Header/Header";

function App() {
  return (
    <>
      <Header />
      <Home />
      <Contact />
    </>
  );
}

export default App;
