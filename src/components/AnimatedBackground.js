// src/components/AnimatedBackground.js
import { motion } from "framer-motion";

export default function AnimatedBackground() {
  const circles = Array.from({ length: 8 });

  return (
    <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", zIndex: -1, overflow: "hidden" }}>
      {circles.map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 0.6, y: [0, -100, 0] }}
          transition={{ duration: 8 + i, repeat: Infinity, delay: i * 0.6 }}
          style={{
            position: "absolute",
            width: 150,
            height: 150,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(255,200,0,0.4), transparent)`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </div>
  );
}
