/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import ProductShowcase from './components/ProductShowcase';
import FlavorExperience from './components/FlavorExperience';
import BrandStory from './components/BrandStory';
import FlavorLab from './components/FlavorLab';
import SocialProof from './components/SocialProof';
import VideoSection from './components/VideoSection';
import LimitedEdition from './components/LimitedEdition';
import StoreLocator from './components/StoreLocator';
import MerchSection from './components/MerchSection';
import Newsletter, { Footer } from './components/Newsletter';

export default function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen">
      {/* Custom Cursor */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-electric-red pointer-events-none z-[9999] hidden md:block"
        animate={{ 
          x: mousePos.x - 16, 
          y: mousePos.y - 16,
          scale: 1
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 250, mass: 0.5 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[9999] hidden md:block"
        animate={{ 
          x: mousePos.x - 4, 
          y: mousePos.y - 4,
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 500, mass: 0.1 }}
      />

      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-electric-red origin-left z-[60]"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        <ProductShowcase />
        <FlavorExperience />
        <BrandStory />
        <FlavorLab />
        <SocialProof />
        <VideoSection />
        <LimitedEdition />
        <StoreLocator />
        <MerchSection />
        <Newsletter />
      </main>

      <Footer />
    </div>
  );
}
