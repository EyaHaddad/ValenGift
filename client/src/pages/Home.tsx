import { motion } from "framer-motion";
import { FloatingHearts } from "@/components/FloatingHearts";
import { Sparkles } from "@/components/Sparkles";
import { useEffect, useState } from "react";
import { useMessages } from "@/hooks/use-messages";

// Romantic quotes to cycle through
const quotes = [
  "Love is not just looking at each other, it's looking in the same direction.",
  "Every love story is beautiful, but ours is my favorite.",
  "You are my sun, my moon, and all my stars.",
  "To the world you may be one person, but to one person you are the world.",
  "In your smile, I see something more beautiful than the stars."
];

export default function Home() {
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const { data: messages } = useMessages(); // Although pure visual, we fetch if any dynamic messages exist

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden dreamy-gradient selection:bg-pink-200">
      {/* Background Effects */}
      <FloatingHearts />
      <Sparkles />
      
      {/* Soft overlay vignette */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_20%,rgba(255,240,245,0.4)_100%)] z-10" />

      {/* Main Container */}
      <main className="relative z-20 flex flex-col items-center justify-center min-h-screen px-4 text-center">
        
        {/* Entrance Animation Wrapper */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="flex flex-col items-center space-y-12 max-w-4xl mx-auto"
        >
          {/* Main Title Section */}
          <div className="relative">
            {/* Subtle decorative ring behind name */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-pink-200/50 rounded-full -z-10"
            />
            
            <motion.h2 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="font-script text-3xl md:text-5xl text-pink-400 mb-4"
            >
              Happy Valentine's Day
            </motion.h2>

            <motion.h1
              animate={{ 
                scale: [1, 1.05, 1],
                textShadow: [
                  "0 0 25px rgba(255, 20, 147, 0.4)",
                  "0 0 50px rgba(255, 20, 147, 0.8)",
                  "0 0 25px rgba(255, 20, 147, 0.4)"
                ]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-br from-rose-600 via-pink-700 to-rose-500 pb-4 uppercase"
            >
              EYA HADDAD
            </motion.h1>

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ delay: 1, duration: 1.5 }}
              className="h-px bg-gradient-to-r from-transparent via-pink-400 to-transparent w-full mt-6 mb-8"
            />
          </div>

          {/* Subtitle / Message */}
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="text-lg md:text-2xl text-slate-600 font-light max-w-2xl leading-relaxed font-sans"
          >
            Spreading love, joy, and light this Valentine’s Day. <br/>
            With love, from my heart to yours 💕
          </motion.p>

          {/* Rotating Quotes */}
          <div className="h-24 flex items-center justify-center">
            <motion.p
              key={currentQuoteIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 1 }}
              className="text-xl md:text-3xl font-serif italic text-rose-400/80 max-w-lg"
            >
              "{quotes[currentQuoteIndex]}"
            </motion.p>
          </div>
        </motion.div>

        {/* Floating Message from DB (if visible) */}
        {messages && messages.filter(m => m.isVisible).map((msg) => (
           <motion.div
             key={msg.id}
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 2 }}
             className="mt-8 p-6 bg-white/30 backdrop-blur-sm rounded-xl border border-white/50 shadow-sm"
           >
             <p className="font-serif text-rose-800 text-lg">{msg.content}</p>
           </motion.div>
        ))}

      </main>

      {/* Footer Signatures - Bottom Corners */}
      <footer className="fixed bottom-0 left-0 w-full p-6 md:p-10 z-30 flex flex-col md:flex-row justify-between items-end pointer-events-none">
        
        {/* Left Signature */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2, duration: 1 }}
          className="text-left mb-4 md:mb-0"
        >
          <p className="text-xs md:text-sm text-slate-400 font-sans tracking-widest uppercase mb-1">
            Created with love
          </p>
          <p className="text-sm md:text-base text-rose-400 font-medium">
            ✨ Designed & Loved by Eya Haddad <br/>
            <span className="text-slate-400 font-normal text-xs">– 2026 Edition –</span>
          </p>
        </motion.div>

        {/* Right Handwritten Signature */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2.2, duration: 1 }}
          className="text-right"
        >
          <div className="transform rotate-[-3deg]">
            <p className="font-script text-4xl md:text-5xl text-rose-500 text-glow">
              Eya ♡
            </p>
            <p className="text-sm text-rose-300 font-serif mt-1 tracking-widest">
              14.02.2026
            </p>
          </div>
        </motion.div>
      </footer>

      {/* Watermark Background Text (Repeated) */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 opacity-[0.015] select-none flex flex-wrap content-center justify-center items-center gap-16 transform -rotate-12 scale-150">
        {Array.from({ length: 20 }).map((_, i) => (
          <span key={i} className="text-6xl md:text-8xl font-serif font-black text-rose-900 whitespace-nowrap">
            EH Signature Love
          </span>
        ))}
      </div>
    </div>
  );
}
