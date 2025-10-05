// Game.js
import React, { useState, useEffect, useRef } from "react";
import { useParams, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

// --- PET IMAGES ---
import puppyHi from "../assets/pets/puppy_hi.webp";
import puppyPlay from "../assets/pets/puppy_play.webp";
import puppyDance from "../assets/pets/puppy_dance.webp";
import puppyEat from "../assets/pets/puppy_eat.webp";
import puppySleep from "../assets/pets/puppy_sleep.webp";
import puppyBath from "../assets/pets/puppy_bath.webp";

import kittenHi from "../assets/pets/kitten_hi.webp";
import kittenPlay from "../assets/pets/kitten_play.webp";
import kittenDance from "../assets/pets/kitten_dance.webp";
import kittenEat from "../assets/pets/kitten_eat.webp";
import kittenSleep from "../assets/pets/kitten_sleep.webp";
import kittenBath from "../assets/pets/kitten_bath.webp";

// --- ROOMS ---
import livingRoom from "../assets/rooms/living_room.jpg";
import playground from "../assets/rooms/playground.jpg";
import danceStage from "../assets/rooms/dance_stage.jpg";
import kitchen from "../assets/rooms/kitchen.jpg";
import bedroom from "../assets/rooms/bedroom.jpg";
import bathroom from "../assets/rooms/bathroom.jpg";

// --- SOUNDS ---
import feedSound from "../assets/sounds/feed.mp3";
import sleepSound from "../assets/sounds/sleep.mp3";
import bathSound from "../assets/sounds/bath.mp3";
import danceSound from "../assets/sounds/dance.mp3";
import playSound from "../assets/sounds/play.mp3";

// --- PET ACTION MAP ---
const petActions = {
  puppy: {
    idle: puppyHi,
    play: puppyPlay,
    dance: puppyDance,
    eat: puppyEat,
    sleep: puppySleep,
    bath: puppyBath,
  },
  kitten: {
    idle: kittenHi,
    play: kittenPlay,
    dance: kittenDance,
    eat: kittenEat,
    sleep: kittenSleep,
    bath: kittenBath,
  },
};

function Game() {
  const { petId } = useParams();
  const location = useLocation();
  const selectedPet = petId || "puppy";

  const queryParams = new URLSearchParams(location.search);
  const petName = queryParams.get("name") || (selectedPet === "puppy" ? "Puppy" : "Kitten");

  const [hunger, setHunger] = useState(50);
  const [happiness, setHappiness] = useState(50);
  const [energy, setEnergy] = useState(50);
  const [experience, setExperience] = useState(0);
  const [ageStage, setAgeStage] = useState("Baby");
  const [action, setAction] = useState("idle");
  const [room, setRoom] = useState(livingRoom);

  const feedAudio = useRef(new Audio(feedSound));
  const sleepAudio = useRef(new Audio(sleepSound));
  const bathAudio = useRef(new Audio(bathSound));
  const danceAudio = useRef(new Audio(danceSound));
  const playAudio = useRef(new Audio(playSound));

  // Auto decay stats
  useEffect(() => {
    const interval = setInterval(() => {
      setHunger((prev) => Math.min(100, prev + 5));
      setEnergy((prev) => Math.max(0, prev - 5));
      setHappiness((prev) => Math.max(0, prev - 2));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Update age based on experience
  useEffect(() => {
    if (experience >= 0 && experience <= 5) setAgeStage("Baby");
    else if (experience >= 6 && experience <= 10) setAgeStage("Young");
    else if (experience >= 11) setAgeStage("Adult");
  }, [experience]);

  // Stop all sounds
  const stopAllAudio = () => {
    [feedAudio, sleepAudio, bathAudio, danceAudio, playAudio].forEach((audioRef) => {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    });
  };

  // Perform action
  const doAction = (type) => {
    stopAllAudio();
    setAction(type);

    switch (type) {
      case "eat":
        setRoom(kitchen);
        setHunger((prev) => Math.max(0, prev - 20));
        setExperience((prev) => prev + 1);
        feedAudio.current.play();
        break;
      case "play":
        setRoom(playground);
        setHappiness((prev) => Math.min(100, prev + 20));
        setEnergy((prev) => Math.max(0, prev - 10));
        setExperience((prev) => prev + 2);
        playAudio.current.play();
        break;
      case "sleep":
        setRoom(bedroom);
        setEnergy((prev) => Math.min(100, prev + 30));
        setExperience((prev) => prev + 1);
        sleepAudio.current.play();
        break;
      case "dance":
        setRoom(danceStage);
        setHappiness((prev) => Math.min(100, prev + 25));
        setEnergy((prev) => Math.max(0, prev - 15));
        setExperience((prev) => prev + 2);
        danceAudio.current.play();
        break;
      case "bath":
        setRoom(bathroom);
        setExperience((prev) => prev + 1);
        bathAudio.current.play();
        break;
      default:
        setRoom(livingRoom);
    }
  };

  return (
    <div className="game">
      <h1>🐾 {petName} - HEAVENAURA</h1>

      <div className="room">
        <motion.img
          src={room}
          alt="room"
          className="room-bg"
          key={room}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        />
        <motion.img
          key={action}
          src={petActions[selectedPet][action]}
          alt={selectedPet}
          className="pet"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
        />
      </div>

      <div className="stats">
        <p>🍖 Hunger: {hunger}</p>
        <p>🎉 Happiness: {happiness}</p>
        <p>⚡ Energy: {energy}</p>
        <p>🌱 {petName} - {ageStage}</p>
        <p>XP: {experience}</p>
      </div>

      <div className="actions">
        <button onClick={() => doAction("eat")}>🍖 Feed {petName}</button>
        <button onClick={() => doAction("play")}>🎮 Play with {petName}</button>
        <button onClick={() => doAction("sleep")}>🛏️ Sleep</button>
        <button onClick={() => doAction("dance")}>💃 Dance</button>
        <button onClick={() => doAction("bath")}>🛁 Bath</button>
      </div>
    </div>
  );
}

export default Game;
