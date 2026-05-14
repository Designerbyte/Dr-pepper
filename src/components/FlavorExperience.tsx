/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import SectionHeader from './SectionHeader';
import { FLAVORS } from '../constants';

export default function FlavorExperience() {
  return (
    <section id="flavors" className="bg-black">
      {FLAVORS.map((flavor, index) => (
        <div 
          key={flavor.id} 
          className="min-h-screen relative flex items-center overflow-hidden"
          style={{ backgroundColor: index % 2 === 0 ? '#050505' : '#0a0a0a' }}
        >
          {/* Large background text */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 whitespace-nowrap overflow-hidden pointer-events-none opacity-[0.02]">
            <span className="text-[40vw] font-black uppercase tracking-tighter leading-none select-none">
              {flavor.name.split(' ').pop()}
            </span>
          </div>

          <div className="container mx-auto px-6 relative z-10 py-20">
            <div className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-16 md:gap-24`}>
              {/* Visual Side */}
              <div className="w-full md:w-1/2 relative h-[500px] flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1 }}
                  viewport={{ once: true, margin: '-100px' }}
                  className="relative z-10 w-full h-full"
                >
                  <img 
                    src={flavor.image} 
                    alt={flavor.name} 
                    className="w-full h-full object-cover rounded-[60px] shadow-2xl"
                    referrerPolicy="no-referrer"
                  />
                  {/* Floating elements based on flavor */}
                  <motion.div 
                    animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-12 -right-12 w-48 h-48 bg-cherry rounded-full mix-blend-screen blur-[60px] opacity-30" 
                  />
                </motion.div>
              </div>

              {/* Text Side */}
              <div className="w-full md:w-1/2 space-y-8">
                <SectionHeader 
                  title={flavor.name} 
                  subtitle={`Flavor Experience 0${index + 1}`}
                  align={index % 2 !== 0 ? 'right' : 'left'}
                  className="!mb-0"
                />
                
                <motion.p
                  initial={{ opacity: 0, x: index % 2 !== 0 ? 50 : -50 }}
                  whileInView={{ opacity: 0.6, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className={`text-xl md:text-2xl font-medium leading-relaxed ${index % 2 !== 0 ? 'text-right' : 'text-left'}`}
                >
                  {flavor.description}
                  {" "}Crafted with our proprietary blend of 23 signature notes, this flavor profile is designed to excite your senses and redefine what a soda can be.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  viewport={{ once: true }}
                  className={`flex items-center gap-6 ${index % 2 !== 0 ? 'justify-end' : 'justify-start'}`}
                >
                  <button className="px-10 py-5 bg-white text-black font-black uppercase tracking-widest text-sm rounded-full hover:bg-electric-red hover:text-white transition-all transform hover:scale-105">
                    Experience it
                  </button>
                  <div className="h-[1px] w-24 bg-white/20" />
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
