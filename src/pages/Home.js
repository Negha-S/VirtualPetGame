import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <div className="home-content">
        <h1>🐾 Welcome to Virtual Pet Game!</h1>
        <button onClick={() => navigate("/select-pet")}>Start Adventure!</button>
      </div>
    </div>
  );
}

export default Home;
