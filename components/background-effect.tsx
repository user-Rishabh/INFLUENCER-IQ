'use client';

import { motion } from 'framer-motion';

export const BackgroundEffect = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none">
      {/* Dynamic Mesh Gradients */}
      <div className="absolute inset-0 opacity-70 dark:opacity-40 transition-opacity duration-1000">
        <motion.div
           animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 45, 0],
            x: ['-20%', '10%', '-20%'],
            y: ['-20%', '10%', '-20%'],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[10%] -left-[10%] w-[70%] h-[70%] bg-gradient-to-br from-[#4f46e5]/40 via-[#7c3aed]/20 to-transparent rounded-full blur-[120px]"
        />
        <motion.div
           animate={{
            scale: [1, 1.4, 1],
            rotate: [0, -90, 0],
            x: ['30%', '-5%', '30%'],
            y: ['10%', '40%', '10%'],
          }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="absolute top-[20%] -right-[15%] w-[60%] h-[60%] bg-gradient-to-bl from-[#0ea5e9]/30 via-[#4f46e5]/10 to-transparent rounded-full blur-[100px]"
        />
        <motion.div
           animate={{
            scale: [1, 1.25, 1],
            x: ['-10%', '5%', '-10%'],
            y: ['50%', '30%', '50%'],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-0 left-[15%] w-[55%] h-[55%] bg-gradient-to-tr from-[#ec4899]/20 via-[#7c3aed]/10 to-transparent rounded-full blur-[130px]"
        />
      </div>
      
      {/* Fine-grained Noise Texture Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05] dark:opacity-[0.08] mix-blend-overlay pointer-events-none" />
      
      {/* Very subtle moving grid for depth */}
      <div 
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" 
        style={{ 
          backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)', 
          backgroundSize: '100px 100px',
          maskImage: 'radial-gradient(ellipse at center, black, transparent 80%)'
        }} 
      />
    </div>
  );
};
