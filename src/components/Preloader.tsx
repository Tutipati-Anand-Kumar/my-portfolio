"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Preloader component that displays a premium smoke-effect loading animation.
 * Features a circular revolving smoke cloud around the user's name.
 * Duration: 3 seconds.
 */
export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000); // 3 seconds as requested

    return () => clearTimeout(timer);
  }, []);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            transition: { duration: 1.2, ease: "easeInOut" }
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#020617] overflow-hidden"
        >
          {/* Background Ambient Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.05),transparent_70%)]" />

          {/* Central Animation Container */}
          <div className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px] flex items-center justify-center scale-75 md:scale-100">
            
            {/* SVG Filter for Smoke/Gooey Look */}
            <svg width="0" height="0" className="absolute">
              <filter id="smoke-filter">
                <feGaussianBlur in="SourceGraphic" stdDeviation="15" result="blur" />
                <feColorMatrix 
                  in="blur" 
                  mode="matrix" 
                  values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 25 -12" 
                  result="smoke" 
                />
                <feComposite in="SourceGraphic" in2="smoke" operator="atop" />
              </filter>
            </svg>

            {/* Revolving Smoke Ring */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ filter: 'url(#smoke-filter)' }}>
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/20"
                  initial={{ 
                    x: Math.cos((i * 30) * Math.PI / 180) * 100,
                    y: Math.sin((i * 30) * Math.PI / 180) * 100 
                  }}
                  animate={{
                    rotate: 360,
                    scale: [1, 1.4, 0.8, 1.2, 1],
                    opacity: [0.2, 0.5, 0.3, 0.6, 0.2],
                  }}
                  transition={{
                    rotate: {
                      duration: 8,
                      repeat: Infinity,
                      ease: "linear",
                    },
                    scale: {
                      duration: 4 + (i % 3),
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                    opacity: {
                      duration: 3 + (i % 2),
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
                  }}
                  style={{
                    backgroundColor: i % 2 === 0 ? 'rgba(255, 255, 255, 0.15)' : 'rgba(59, 130, 246, 0.2)',
                    transformOrigin: '50% 50%',
                  }}
                />
              ))}
            </div>

            {/* Faster Inner Glow Ring */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute w-[160px] h-[160px] md:w-[220px] md:h-[220px] rounded-full border border-blue-500/10 border-t-blue-400/40"
            />

            {/* Center Content: Name */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="relative z-10 flex flex-col items-center text-center px-4"
            >
              <div className="relative">
                <motion.h1
                  animate={{ 
                    textShadow: [
                      "0 0 10px rgba(255,255,255,0.2)",
                      "0 0 30px rgba(59,130,246,0.4)",
                      "0 0 10px rgba(255,255,255,0.2)"
                    ]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="text-3xl md:text-5xl font-black text-white tracking-[0.3em] uppercase"
                >
                  Anand
                </motion.h1>
              </div>

              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100px" }}
                transition={{ delay: 1, duration: 1.5, ease: "circOut" }}
                className="h-[2px] bg-gradient-to-r from-transparent via-blue-400/50 to-transparent my-4"
              />

              <motion.h2
                initial={{ opacity: 0, letterSpacing: "0.2em" }}
                animate={{ opacity: 1, letterSpacing: "0.5em" }}
                transition={{ delay: 1.2, duration: 1 }}
                className="text-sm md:text-lg font-bold text-blue-300/80 uppercase"
              >
                Kumar
              </motion.h2>
            </motion.div>
          </div>

          {/* Minimal Progress Line */}
          <div className="absolute bottom-20 w-40 h-[1px] bg-white/5 overflow-hidden">
             <motion.div
               initial={{ x: "-100%" }}
               animate={{ x: "0%" }}
               transition={{ duration: 4, ease: "linear" }}
               className="h-full bg-blue-500/40"
             />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
