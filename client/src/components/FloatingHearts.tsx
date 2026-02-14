import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const Heart = ({ delay, duration, size, left }: { delay: number; duration: number; size: number; left: number }) => (
  <motion.div
    initial={{ y: "110vh", opacity: 0, scale: 0.5 }}
    animate={{ 
      y: "-10vh", 
      opacity: [0, 1, 1, 0],
      scale: [0.5, 1, 1.2, 1],
      rotate: [0, 10, -10, 0]
    }}
    transition={{ 
      duration: duration, 
      repeat: Infinity, 
      delay: delay,
      ease: "linear"
    }}
    style={{
      position: "fixed",
      left: `${left}%`,
      fontSize: `${size}px`,
      color: "rgba(220, 20, 60, 0.6)", // Deeper, more vibrant crimson red
      zIndex: 0,
      pointerEvents: "none",
      filter: "drop-shadow(0 0 5px rgba(220, 20, 60, 0.3))"
    }}
  >
    ♥
  </motion.div>
);

export function FloatingHearts() {
  const [hearts, setHearts] = useState<Array<{ id: number; delay: number; duration: number; size: number; left: number }>>([]);

  useEffect(() => {
    // Generate static set of hearts to avoid re-renders
    const newHearts = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      delay: Math.random() * 20,
      duration: 15 + Math.random() * 15,
      size: 20 + Math.random() * 40,
      left: Math.random() * 100
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((h) => (
        <Heart key={h.id} {...h} />
      ))}
    </div>
  );
}
