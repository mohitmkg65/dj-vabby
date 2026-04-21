/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-luxury-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image Pane with decorative frame */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="relative z-10 aspect-[4/5] overflow-hidden">
              <img 
                src="https://picsum.photos/seed/dj-portrait/800/1000" 
                alt="DJ VABBY" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative Gold Frame */}
            <div className="absolute -top-6 -left-6 w-full h-full border border-gold/30 -z-0 translate-x-4 translate-y-4" />
            <div className="absolute top-12 -right-6 flex flex-col gap-4 text-gold/20 font-display text-7xl select-none leading-none -z-0">
              <span>EST.</span>
              <span>2015</span>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="font-alt text-[10px] uppercase tracking-[0.5em] text-gold/60 mb-4 block">
              The Art of Performance
            </span>
            <h2 className="text-4xl md:text-6xl mb-8 leading-tight">
              Sophisticated Sound. <br />
              <span className="italic font-serif font-light opacity-80">Unmatched energy.</span>
            </h2>
            <div className="space-y-6 font-serif text-lg text-white/60 leading-relaxed max-w-xl">
              <p>
                DJ VABBY, known to his elite circle as VABSTER, is more than just a performer—he is a sonic architect. Specializing in high-end luxury events, his signature style blends classic elegance with modern intensity.
              </p>
              <p>
                From exclusive Pune soirées to destination weddings across the globe, he curates bespoke musical journeys that transcend the ordinary. Every set is a tailored experience, meticulously crafted to mirror the prestige of the occasion.
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-2 gap-8 border-t border-white/10 pt-10">
              <div>
                <h4 className="font-display text-3xl text-gold mb-1">500+</h4>
                <p className="font-alt text-[10px] uppercase tracking-widest text-white/40">Luxury Events</p>
              </div>
              <div>
                <h4 className="font-display text-3xl text-gold mb-1">12+</h4>
                <p className="font-alt text-[10px] uppercase tracking-widest text-white/40">Countries</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
