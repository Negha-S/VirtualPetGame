// src/components/AnimatedHome.js
import { motion } from "framer-motion";

export default function AnimatedHome() {
  const shapes = Array.from({ length: 6 });

  return (
    <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", zIndex: -1, overflow: "hidden", background: "linear-gradient(to right, #ffecb3, #ffe0b2, #ffccbc)" }}>
      {shapes.map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: 200, scale: 0 }}
          animate={{ y: [200, 50, 200], scale: [0, 1, 0] }}
          transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.5 }}
          style={{
            position: "absolute",
            width: 80,
            height: 80,
            borderRadius: "50%",
            backgroundColor: `hsl(${i*60}, 70%, 60%)`,
            top: `${Math.random() * 80 + 10}%`,
            left: `${Math.random() * 80 + 10}%`,
          }}
        />
      ))}
    </div>
  );
}
