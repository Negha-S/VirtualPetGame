import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import SelectPet from "./pages/SelectPet";
import Game from "./pages/Game";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/select-pet" element={<SelectPet />} />
        <Route path="/game/:petId" element={<Game />} />
      </Routes>
    </Router>
  );
}

export default App;
