/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import SectionHeader from './SectionHeader';
import { Mail, ArrowRight, Twitter, Instagram, Youtube, Facebook } from 'lucide-react';

export default function Newsletter() {
  return (
    <section className="py-32 bg-[#050505] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cherry/5 rounded-full blur-[200px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-12">
          <SectionHeader 
            title="Join the Pepper Culture" 
            subtitle="The Inner Circle"
          />
          
          <p className="text-white/50 text-xl font-medium max-w-2xl mx-auto">
            Get exclusive early access to flavor drops, limited merch, and secret events.
          </p>

          <form className="relative max-w-md mx-auto group">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30 group-focus-within:text-electric-red transition-colors" />
                <input 
                  type="email" 
                  placeholder="Your Email Address" 
                  className="w-full pl-16 pr-6 py-5 bg-white/5 border border-white/10 rounded-full focus:outline-none focus:border-electric-red transition-all text-white font-medium"
                />
              </div>
              <button 
                type="submit"
                className="px-10 py-5 bg-white text-black font-black uppercase tracking-widest text-sm rounded-full hover:bg-electric-red hover:text-white transition-all transform hover:scale-105 active:scale-95 shadow-xl"
              >
                Sign Up
              </button>
            </div>
          </form>

          <p className="text-[10px] uppercase font-mono tracking-widest text-white/20">
            By signing up, you agree to our <a href="#" className="underline">Terms of Service</a> & <a href="#" className="underline">Privacy Policy</a>
          </p>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="pt-32 pb-12 bg-black border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 pb-20">
          <div className="col-span-2 lg:col-span-1">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Dr_Pepper_logo.svg/2560px-Dr_Pepper_logo.svg.png" 
              alt="Dr Pepper Logo" 
              className="h-8 w-auto mb-8 filter grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer"
              referrerPolicy="no-referrer"
            />
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              One of a Kind since 1885. The original blend of 23 flavors that changed the world of taste forever.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <h5 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Flavor</h5>
            <div className="flex flex-col gap-4 text-sm font-medium text-white/40">
              <a href="#" className="hover:text-white transition-colors">Dr Pepper Original</a>
              <a href="#" className="hover:text-white transition-colors">Diet Dr Pepper</a>
              <a href="#" className="hover:text-white transition-colors">Dr Pepper Cherry</a>
              <a href="#" className="hover:text-white transition-colors">Dr Pepper & Cream Soda</a>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h5 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Brand</h5>
            <div className="flex flex-col gap-4 text-sm font-medium text-white/40">
              <a href="#" className="hover:text-white transition-colors">Our History</a>
              <a href="#" className="hover:text-white transition-colors">Pepper Culture</a>
              <a href="#" className="hover:text-white transition-colors">Museum</a>
              <a href="#" className="hover:text-white transition-colors">Careers</a>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h5 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Support</h5>
            <div className="flex flex-col gap-4 text-sm font-medium text-white/40">
              <a href="#" className="hover:text-white transition-colors">Contact Us</a>
              <a href="#" className="hover:text-white transition-colors">FAQ</a>
              <a href="#" className="hover:text-white transition-colors">Store Locator</a>
              <a href="#" className="hover:text-white transition-colors">Accessibility</a>
            </div>
          </div>

          <div className="col-span-2 lg:col-span-1 flex flex-col gap-8">
            <div className="space-y-4">
              <h5 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Connect</h5>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center hover:bg-electric-red transition-all group">
                  <Twitter className="w-4 h-4 text-white/60 group-hover:text-white" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center hover:bg-electric-red transition-all group">
                  <Instagram className="w-4 h-4 text-white/60 group-hover:text-white" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center hover:bg-electric-red transition-all group">
                  <Youtube className="w-4 h-4 text-white/60 group-hover:text-white" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center hover:bg-electric-red transition-all group">
                  <Facebook className="w-4 h-4 text-white/60 group-hover:text-white" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between gap-8 items-center">
          <p className="text-[10px] uppercase font-mono tracking-widest text-white/20">
            © {currentYear} Keurig Dr Pepper. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-8 text-[10px] uppercase font-mono tracking-widest text-white/20">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white transition-colors">Cookies Policy</a>
            <a href="#" className="hover:text-white transition-colors">Do Not Sell My Info</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
