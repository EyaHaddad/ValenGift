import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const Sparkle = ({ x, y, delay, scale }: { x: number; y: number; delay: number; scale: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ 
      opacity: [0, 1, 0],
      scale: [0, scale, 0],
      rotate: [0, 45, 90]
    }}
    transition={{ 
      duration: 2 + Math.random() * 2, 
      repeat: Infinity, 
      delay: delay,
      repeatDelay: Math.random() * 5
    }}
    style={{
      position: "absolute",
      left: `${x}%`,
      top: `${y}%`,
      width: "4px",
      height: "4px",
      borderRadius: "50%",
      backgroundColor: "#ffd700", // Gold
      boxShadow: "0 0 10px 2px rgba(255, 215, 0, 0.6)",
      zIndex: 1
    }}
  />
);

export function Sparkles() {
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number; delay: number; scale: number }>>([]);

  useEffect(() => {
    const newSparkles = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
      scale: 0.5 + Math.random() * 1
    }));
    setSparkles(newSparkles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {sparkles.map((s) => (
        <Sparkle key={s.id} {...s} />
      ))}
    </div>
  );
}
