import React from 'react';
import { motion } from 'framer-motion';

// Glassmorphism Card
export const Card: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({ children, className = "", delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: delay, ease: "easeOut" }}
    className={`bg-[#113B4F]/40 backdrop-blur-md border border-[#3282B8]/30 rounded-2xl p-6 shadow-xl hover:shadow-[#3282B8]/20 hover:-translate-y-1 transition-all duration-300 ${className}`}
  >
    {children}
  </motion.div>
);

// Article Badge
export const ArticleBadge: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="inline-block px-3 py-1 mb-2 text-xs font-bold tracking-wider text-[#0A1B2A] bg-[#C8D1D9] rounded-full shadow-lg font-heading">
    {children}
  </span>
);

// Title Component
export const SlideTitle: React.FC<{ children: React.ReactNode; subtitle?: string }> = ({ children, subtitle }) => (
  <div className="mb-8 text-center relative z-10">
    <motion.h2 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-4xl md:text-5xl font-bold font-heading text-white tracking-tight drop-shadow-lg"
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="w-24 h-1 bg-[#3282B8] mx-auto mt-4 rounded-full"
      />
    )}
  </div>
);

// Progress Bar
export const ProgressBar: React.FC<{ current: number; total: number }> = ({ current, total }) => {
  const progress = ((current + 1) / total) * 100;
  return (
    <div className="fixed top-0 left-0 right-0 h-1.5 bg-[#000]/50 z-50">
      <motion.div 
        className="h-full bg-gradient-to-r from-[#3282B8] to-[#60A5FA] shadow-[0_0_10px_rgba(50,130,184,0.8)]"
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.5 }}
      />
    </div>
  );
};

// Navigation Buttons
export const NavButton: React.FC<{ direction: 'left' | 'right'; onClick: () => void; disabled?: boolean }> = ({ direction, onClick, disabled }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`fixed top-1/2 -translate-y-1/2 z-40 p-4 rounded-full text-white transition-all duration-300 backdrop-blur-sm
      ${direction === 'left' ? 'left-4' : 'right-4'}
      ${disabled ? 'opacity-0 cursor-default' : 'opacity-40 hover:opacity-100 hover:bg-[#3282B8]/20 cursor-pointer'}
    `}
  >
    {direction === 'left' ? (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
    ) : (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
    )}
  </button>
);