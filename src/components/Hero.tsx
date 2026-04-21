/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image/Video with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/dj-performance/1920/1080?blur=2" 
          alt="Cinematic Performance"
          className="w-full h-full object-cover transform scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/60 via-luxury-black/40 to-luxury-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-block font-alt text-xs uppercase tracking-[0.4em] text-gold mb-6">
            Curating Premium Experiences
          </span>
          <h1 className="text-5xl md:text-8xl lg:text-9xl mb-8 leading-[0.9]">
            Where Music <br />
            <span className="italic font-serif font-light text-white/90">Meets Luxury</span>
          </h1>
          <p className="font-serif text-lg md:text-2xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Elevating elite gatherings through sophisticated soundscapes and cinematic performance energy.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <motion.a
              href="#book"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-4 bg-gold text-black font-alt font-bold uppercase text-xs tracking-widest hover:bg-gold-light transition-colors"
            >
              Book an Experience
            </motion.a>
            <motion.a
              href="#videos"
              whileHover={{ x: 5 }}
              className="px-10 py-4 border border-white/20 hover:border-white/40 text-white font-alt uppercase text-xs tracking-widest transition-all"
            >
              View Performances
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <ChevronDown size={14} />
      </motion.div>
    </section>
  );
}
