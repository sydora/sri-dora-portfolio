'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LandingGate from './LandingGate';
import LiquidEther from './LiquidEther';

export default function PortfolioWrapper({ children }: { children: React.ReactNode }) {
  const [hasEntered, setHasEntered] = useState(false);

  return (
    <div className="relative w-full min-h-screen">
      {/* Persistent Fluid Background */}
      <div className="fixed inset-0 z-[-100]">
        <LiquidEther
          colors={[ '#ff4fd8', '#a855f7', '#1d1d1d' ]}
          mouseForce={20}
          cursorSize={100}
          isViscous
          viscous={30}
          iterationsViscous={32}
          iterationsPoisson={32}
          resolution={0.5}
          isBounce={false}
          autoDemo
          autoSpeed={0.5}
          autoIntensity={2.2}
          takeoverDuration={0.25}
          autoResumeDelay={3000}
          autoRampDuration={0.6}
        />
      </div>

      <AnimatePresence>
        {!hasEntered && (
          <motion.div
            key="gate"
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="fixed inset-0 z-50"
          >
            <LandingGate onEnter={() => setHasEntered(true)} />
          </motion.div>
        )}
      </AnimatePresence>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: hasEntered ? 1 : 0 }}
        transition={{ duration: 1.2, ease: 'easeInOut', delay: hasEntered ? 0.2 : 0 }}
        className="relative z-10"
        style={{ pointerEvents: hasEntered ? 'auto' : 'none' }}
      >
        {children}
      </motion.div>
    </div>
  );
}
