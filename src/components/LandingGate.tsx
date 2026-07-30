'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import CurvedLoop from './CurvedLoop';
import SpotlightCard from './SpotlightCard';

interface LandingGateProps {
  onEnter: () => void;
}

export default function LandingGate({ onEnter }: LandingGateProps) {
  const [isEntering, setIsEntering] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleEnter = () => {
    setIsEntering(true);
    // Sequence: Wait for text change, zoom in, black fade, then call onEnter
    setTimeout(() => {
      onEnter();
    }, 1500);
  };

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-transparent overflow-hidden font-sans">
      

      {/* Curved Loop Marquee Ticker (Behind button) */}
      <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 -z-10 flex opacity-20 mix-blend-screen pointer-events-auto">
        <CurvedLoop 
          marqueeText="GENERATIVE AI ENGINEER • MACHINE LEARNING ENTHUSIAST • AI ENGINEERING STUDENT •"
          speed={1.5}
          curveAmount={300}
          direction="left"
          interactive={true}
          className="text-[#e5bddf] font-mono tracking-tighter"
        />
      </div>

      {/* Top Center Text */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: isEntering ? 0 : 1, y: 0 }}
        transition={{ duration: 1 }}
        className="absolute top-12 left-1/2 -translate-x-1/2 text-center flex flex-col items-center z-10 w-full px-4"
      >
        <h1 className="text-xl sm:text-3xl md:text-5xl font-bold flex flex-row items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap">
          <span className="text-white">Sri Yenmula</span>
          <span className="text-[#ff4fd8] drop-shadow-[0_0_15px_rgba(255,79,216,0.6)]">Dora</span>
        </h1>
        <p className="mt-4 text-[10px] sm:text-xs md:text-sm tracking-[0.25em] sm:tracking-[0.3em] text-[#e5bddf]/80 uppercase whitespace-nowrap">
          AI Engineering Student
        </p>
      </motion.div>

      {/* Center Button */}
      <motion.button
        onClick={handleEnter}
        animate={isEntering ? { scale: 150, backgroundColor: '#0a0a0a', borderColor: 'transparent', opacity: 1 } : { scale: 1 }}
        whileHover={!isEntering ? { scale: 1.05 } : {}}
        transition={{ duration: isEntering ? 1.2 : 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={`relative rounded-full z-20 ${isEntering ? 'pointer-events-none' : ''}`}
      >
        <SpotlightCard
          spotlightColor="rgba(255, 79, 216, 0.4)"
          className="w-[280px] sm:w-[300px] h-[80px] sm:h-[90px] rounded-full border border-[#ff4fd8]/20 bg-[#1d1d1d]/60 backdrop-blur-xl flex items-center justify-center"
        >
          <div className="w-full h-full flex items-center justify-center">
            <motion.span 
              animate={isEntering ? { opacity: 0, scale: 0.8 } : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="text-white font-bold tracking-[0.4em] text-xl absolute"
            >
              OPEN
            </motion.span>
            
            <motion.span 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isEntering ? { opacity: 1, scale: 0.02 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-[#ff4fd8] font-bold tracking-[0.2em] text-xl absolute drop-shadow-[0_0_10px_rgba(255,79,216,0.8)] whitespace-nowrap"
              style={{ transformOrigin: 'center' }}
            >
              WELCOME
            </motion.span>
          </div>
        </SpotlightCard>
      </motion.button>

      {/* Bottom Center Arrow */}
      <motion.div 
        animate={{ y: [0, 15, 0], opacity: isEntering ? 0 : [0.3, 0.8, 0.3] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-[#ff4fd8]/80 z-10"
      >
        <ChevronDown className="w-8 h-8" />
      </motion.div>
      
      {/* Final Black Fade Overlay */}
      <AnimatePresence>
        {isEntering && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.9 }}
            className="absolute inset-0 bg-[#0a0a0a] z-50 pointer-events-none"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
