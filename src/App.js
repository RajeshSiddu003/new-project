import "./app.css";

import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Link } from "react-router-dom";
import axios from "axios";

import Navbar from "./Components/navbar";
import Page1 from "./Pages/pageOne";
import Page2 from "./Pages/pageTwo";
import Home from "./Pages/home";


function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pageOne" element={<Page1 />} />
          <Route path="/pageTwo" element={<Page2 />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;