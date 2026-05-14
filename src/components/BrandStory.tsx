/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import SectionHeader from './SectionHeader';

const MILESTONES = [
  { year: '1885', title: 'The Invention', desc: 'Charles Alderton, a young pharmacist, creates the unique formula in Waco, Texas.', image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=2070&auto=format&fit=crop' },
  { year: '1904', title: 'Worlds Fair', desc: 'Dr Pepper is introduced to millions at the Louisiana Purchase Exposition.', image: 'https://images.unsplash.com/photo-1513519245088-0e12902e15ca?q=80&w=2070&auto=format&fit=crop' },
  { year: '1970', title: 'The Peppers', desc: 'The "Be a Pepper" campaign captures the heart of a generation.', image: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=2070&auto=format&fit=crop' },
  { year: '2024', title: 'Modern Icon', desc: 'Still the same one-of-a-kind blend, now evolved for a new era.', image: 'https://images.unsplash.com/photo-1547595628-c61a29f496f0?q=80&w=1974&auto=format&fit=crop' },
];

export default function BrandStory() {
  return (
    <section id="story" className="py-32 bg-[#050505] relative">
      <div className="container mx-auto px-6">
        <SectionHeader 
          title="Legacy of the 23" 
          subtitle="Our Journey"
        />

        <div className="relative mt-24">
          {/* Vertical central line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 -translate-x-1/2 hidden sm:block" />

          <div className="space-y-24 md:space-y-0">
            {MILESTONES.map((stone, idx) => (
              <div 
                key={stone.year} 
                className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-0 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''} md:min-h-[400px]`}
              >
                {/* Year Marker */}
                <div className="absolute left-0 sm:left-[20px] md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full glass border border-white/20 z-20 flex items-center justify-center p-1 bg-black">
                   <div className="w-full h-full rounded-full bg-cherry/40 animate-pulse" />
                </div>

                {/* Content Side */}
                <div className="w-full md:w-1/2 px-0 sm:px-12 md:px-24">
                  <motion.div
                    initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className={`space-y-4 ${idx % 2 !== 0 ? 'md:text-right' : 'md:text-left'}`}
                  >
                    <span className="text-4xl md:text-6xl font-display font-black text-white/20">{stone.year}</span>
                    <h4 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">{stone.title}</h4>
                    <p className="text-white/50 leading-relaxed max-w-md mx-auto md:mx-0">
                      {stone.desc}
                    </p>
                  </motion.div>
                </div>

                {/* Image Side */}
                <div className="w-full md:w-1/2 px-0 sm:px-12 md:px-24">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, x: idx % 2 === 0 ? 50 : -50 }}
                    whileInView={{ opacity: 1, scale: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative aspect-video rounded-[30px] overflow-hidden group shadow-2xl"
                  >
                    <img 
                      src={stone.image} 
                      alt={stone.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
