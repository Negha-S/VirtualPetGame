import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "./SelectPet.css";
import puppyHi from "../assets/pets/puppy_hi.webp";
import kittenHi from "../assets/pets/kitten_hi.webp";

function SelectPet() {
  const navigate = useNavigate();
  const [selectedPet, setSelectedPet] = useState(null);
  const [petName, setPetName] = useState("");

  const handlePetClick = (pet) => setSelectedPet(pet);

  const handleSubmit = () => {
    if (!petName.trim()) {
      alert("Please enter a name for your pet!");
      return;
    }
    navigate(`/game/${selectedPet}?name=${encodeURIComponent(petName)}`);
  };

  return (
    <div className="select-pet">
      <div className="select-pet-content">
        <h1>Choose Your Pet 🐶🐱</h1>

        {!selectedPet ? (
          <div className="pet-options">
            <motion.div
              className="pet-card"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handlePetClick("puppy")}
            >
              <img src={puppyHi} alt="Puppy" />
              <p>Adopt Puppy 🐶</p>
            </motion.div>

            <motion.div
              className="pet-card"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handlePetClick("kitten")}
            >
              <img src={kittenHi} alt="Kitten" />
              <p>Adopt Kitten 🐱</p>
            </motion.div>
          </div>
        ) : (
          <div className="name-pet">
            <h2>Name your {selectedPet === "puppy" ? "Puppy 🐶" : "Kitten 🐱"}</h2>
            <input
              type="text"
              placeholder="Enter pet name"
              value={petName}
              onChange={(e) => setPetName(e.target.value)}
            />
            <div className="name-buttons">
              <button onClick={handleSubmit} className="start-btn">
                Start Adventure!
              </button>
              <button onClick={() => setSelectedPet(null)} className="back-btn">
                Back
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default SelectPet;
