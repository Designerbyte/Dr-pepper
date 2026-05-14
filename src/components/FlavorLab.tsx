/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import SectionHeader from './SectionHeader';
import { Beaker, Sparkles, RefreshCw } from 'lucide-react';

const INGREDIENTS = [
  { id: 'cherry', name: 'Dark Cherry', color: '#711F25' },
  { id: 'vanilla', name: 'Royal Vanilla', color: '#F5F5DC' },
  { id: 'spice', name: 'Secret Spice', color: '#4A0E0E' },
  { id: 'citrus', name: 'Zesty Citrus', color: '#D4AF37' },
  { id: 'caramel', name: 'Black Caramel', color: '#1A0A0A' },
];

export default function FlavorLab() {
  const [selected, setSelected] = useState<string[]>([]);
  const [mixing, setMixing] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const toggleIngredient = (id: string) => {
    if (selected.includes(id)) {
      setSelected(selected.filter(i => i !== id));
    } else if (selected.length < 3) {
      setSelected([...selected, id]);
    }
  };

  const handleMix = () => {
    if (selected.length === 0) return;
    setMixing(true);
    setResult(null);
    setTimeout(() => {
      setMixing(false);
      setResult("You've created a Legendary Brew! 23+ flavors unlocked.");
    }, 2000);
  };

  const reset = () => {
    setSelected([]);
    setResult(null);
  };

  return (
    <section className="py-32 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute inset-0 bg-grain pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader 
          title="Interactive Flavor Lab" 
          subtitle="Be the alchemist"
        />

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Controls */}
          <div className="space-y-8">
            <h3 className="text-3xl font-display font-bold uppercase tracking-tight">
              Select 3 Base Notes
            </h3>
            <div className="flex flex-wrap gap-4">
              {INGREDIENTS.map(ing => (
                <button
                  key={ing.id}
                  onClick={() => toggleIngredient(ing.id)}
                  className={`
                    px-6 py-3 rounded-full border-2 transition-all duration-300 flex items-center gap-2
                    ${selected.includes(ing.id) 
                      ? 'border-electric-red bg-electric-red text-white scale-105 shadow-[0_0_20px_rgba(212,18,23,0.4)]' 
                      : 'border-white/10 bg-white/5 text-white/60 hover:border-white/30'}
                  `}
                  disabled={mixing || result !== null}
                >
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: ing.color }} />
                  <span className="text-sm font-bold uppercase tracking-widest">{ing.name}</span>
                </button>
              ))}
            </div>

            <div className="pt-8 flex gap-4">
              <button
                onClick={handleMix}
                disabled={selected.length === 0 || mixing || result !== null}
                className="flex-1 px-8 py-4 bg-white text-black font-black uppercase tracking-widest rounded-full hover:bg-electric-red hover:text-white transition-all disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-black"
              >
                {mixing ? 'Mixing...' : 'Synthesize'}
              </button>
              {(selected.length > 0 || result) && (
                <button
                  onClick={reset}
                  className="p-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-white"
                >
                  <RefreshCw className={`w-6 h-6 ${mixing ? 'animate-spin' : ''}`} />
                </button>
              )}
            </div>
          </div>

          {/* Visualizer */}
          <div className="relative aspect-square glass rounded-[60px] flex items-center justify-center p-12 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cherry/20 to-black/40" />
            
            {/* Liquid Tank */}
            <div className="relative w-full h-full border-4 border-white/10 rounded-[40px] overflow-hidden flex flex-col justify-end bg-black/40 backdrop-blur-xl">
              <AnimatePresence>
                {selected.map((id, idx) => {
                  const ing = INGREDIENTS.find(i => i.id === id);
                  return (
                    <motion.div
                      key={id}
                      initial={{ height: 0 }}
                      animate={{ height: `${(idx + 1) * 33}%` }}
                      exit={{ height: 0 }}
                      transition={{ type: 'spring', damping: 20 }}
                      className="absolute bottom-0 left-0 w-full z-10"
                      style={{ 
                        backgroundColor: ing?.color,
                        opacity: 0.6,
                        mixBlendMode: 'screen'
                      }}
                    >
                      {/* Bubbles */}
                      <div className="absolute inset-0">
                        {[...Array(5)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute w-2 h-2 bg-white/40 rounded-full"
                            style={{ left: Math.random() * 100 + '%' }}
                            animate={{ y: [-10, -200], opacity: [0, 1, 0] }}
                            transition={{ duration: 2, repeat: Infinity, delay: Math.random() * 2 }}
                          />
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {/* Mixing Animation overlay */}
              {mixing && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/60"
                >
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="mb-4"
                  >
                    <RefreshCw className="w-12 h-12 text-white" />
                  </motion.div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.4em] animate-pulse">Processing flavors...</p>
                </motion.div>
              )}

              {/* Result State */}
              {result && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 z-50 flex flex-col items-center justify-center p-8 text-center bg-black/80"
                >
                  <Sparkles className="w-16 h-16 text-electric-red mb-6 animate-bounce" />
                  <h4 className="text-3xl font-display font-black uppercase tracking-tight mb-4">{result}</h4>
                  <button className="px-6 py-2 bg-white text-black text-[10px] font-bold uppercase tracking-widest rounded-full">Share Combination</button>
                </motion.div>
              )}

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10 pointer-events-none">
                <Beaker className="w-48 h-48 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
