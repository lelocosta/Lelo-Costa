import React from 'react';
import { Scale, Gavel, BookOpen, Pilcrow, Library } from 'lucide-react';
import { motion } from 'framer-motion';

export const LegalBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none">
      {/* Base Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A1B2A] via-[#113B4F] to-[#000000]" />
      
      {/* Animated Gradient Overlay for texture */}
      <motion.div 
        animate={{ opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(50,130,184,0.1),transparent_70%)]"
      />

      {/* Watermarks */}
      {/* Large Scale (Themis) */}
      <motion.div 
        className="absolute top-[-5%] right-[-5%] opacity-[0.05] text-[#C8D1D9]"
        initial={{ rotate: -10 }}
        animate={{ rotate: 0 }}
        transition={{ duration: 20, repeat: Infinity, repeatType: "mirror" }}
      >
        <Scale size={800} strokeWidth={0.5} />
      </motion.div>

      {/* Gavel (Bottom Left) */}
      <motion.div 
        className="absolute bottom-[-10%] left-[-5%] opacity-[0.08] text-[#3282B8]"
        initial={{ rotate: 45 }}
        animate={{ rotate: 55 }}
        transition={{ duration: 15, repeat: Infinity, repeatType: "mirror" }}
      >
        <Gavel size={600} strokeWidth={0.8} />
      </motion.div>

      {/* Paragraph Symbol (Center Floating) */}
      <motion.div 
        className="absolute top-[40%] left-[20%] opacity-[0.03] text-white"
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      >
        <Pilcrow size={300} strokeWidth={1} />
      </motion.div>

      {/* Book (Top Left) */}
      <div className="absolute top-[10%] left-[5%] opacity-[0.04] text-[#C8D1D9]">
        <BookOpen size={400} strokeWidth={0.5} />
      </div>

       {/* Columns (Bottom Right) */}
      <div className="absolute bottom-[5%] right-[20%] opacity-[0.04] text-[#C8D1D9]">
        <Library size={350} strokeWidth={0.5} />
      </div>

      {/* Subtle Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03]" 
           style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>
    </div>
  );
};