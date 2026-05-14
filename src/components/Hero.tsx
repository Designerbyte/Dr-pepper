/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  
  const canY = useTransform(scrollY, [0, 1000], [0, 200]);
  const canRotate = useTransform(scrollY, [0, 1000], [0, 45]);
  const textScale = useTransform(scrollY, [0, 500], [1, 1.2]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Background with grain and subtle gradient */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cherry/20 to-black pointer-events-none" />
        <div className="absolute inset-0 bg-grain pointer-events-none" />
        
        {/* Animated Particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full opacity-20"
              initial={{ 
                x: Math.random() * 100 + '%', 
                y: '110%',
                scale: Math.random() * 0.5 + 0.5
              }}
              animate={{ 
                y: '-10%',
                x: (Math.random() - 0.5) * 20 + 50 + '%'
              }}
              transition={{ 
                duration: Math.random() * 5 + 5, 
                repeat: Infinity, 
                ease: 'linear',
                delay: Math.random() * 5
              }}
            />
          ))}
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">
        {/* Massive Headline */}
        <motion.div
          style={{ scale: textScale, opacity }}
          className="text-center mb-12"
        >
          <motion.h1 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[15vw] md:text-[12vw] leading-[0.8] font-black uppercase tracking-tighter text-white"
          >
            One of a <br />
            <span className="text-cherry-dark text-stroke-white" style={{ WebkitTextStroke: '2px white' }}>Kind.</span>
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-6 text-white/50 text-sm md:text-base font-mono uppercase tracking-[0.4em]"
          >
            23 Flavors. Since 1885.
          </motion.p>
        </motion.div>

        {/* Floating Can Render (Using High Quality Placeholder) */}
        <motion.div
          style={{ y: canY, rotate: canRotate }}
          initial={{ y: 200, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ 
            type: 'spring', 
            damping: 20, 
            stiffness: 100, 
            delay: 1 
          }}
          className="relative w-full max-w-[400px] aspect-[1/2] flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-cherry rounded-full blur-[120px] opacity-20 animate-pulse" />
          <img 
            src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=2070&auto=format&fit=crop" 
            alt="Cold Dr Pepper Can" 
            className="h-full w-auto object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative z-10"
            referrerPolicy="no-referrer"
          />
          {/* Condensation FX Overlay */}
          <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-t from-black/20 to-transparent mix-blend-overlay" />
        </motion.div>

        {/* CTAs */}
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="flex flex-col sm:flex-row gap-6 mt-12 items-center"
        >
          <button className="group relative px-8 py-4 bg-white text-black font-black uppercase tracking-widest rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-2xl">
            <span className="relative z-10 flex items-center gap-2">
              Taste The Legend <ArrowRight className="w-4 h-4" />
            </span>
            <div className="absolute inset-0 bg-electric-red translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16, 1, 0.3, 1]" />
            <div className="absolute inset-0 bg-electric-red opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
          
          <button className="flex items-center gap-3 text-white/70 hover:text-white transition-colors group">
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10 transition-colors">
              <Play className="w-4 h-4 fill-white" />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest">Our Story</span>
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase font-bold tracking-[0.3em]">Explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/30 to-transparent" />
      </motion.div>
    </section>
  );
}
