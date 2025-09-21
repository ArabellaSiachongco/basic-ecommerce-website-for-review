import React from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Card from "./components/Card";

const App = () => {
  return (
    <>
      <Router>
        <Home />
        <Navbar />
        <Card />

        <Routes>
          <Route path="/" element={<Home />} />
          {/* <Route path="/dishes" element={<Dishes />} /> */}
        </Routes>
      </Router>
    </>
  );
};

export default App;
