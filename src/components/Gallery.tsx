/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

const images = [
  { src: 'https://picsum.photos/seed/dance-1/800/600', span: 'col-span-2' },
  { src: 'https://picsum.photos/seed/dance-2/800/1000', span: 'row-span-2' },
  { src: 'https://picsum.photos/seed/dance-3/800/600', span: '' },
  { src: 'https://picsum.photos/seed/dance-4/800/600', span: '' },
  { src: 'https://picsum.photos/seed/dance-5/800/1000', span: 'row-span-2' },
  { src: 'https://picsum.photos/seed/dance-6/800/600', span: 'col-span-2' },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-luxury-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="font-alt text-[10px] uppercase tracking-[0.5em] text-gold/60 mb-4 block">
            Visual Storytelling
          </span>
          <h2 className="text-4xl md:text-5xl font-display">Moments <span className="font-serif italic font-light opacity-60">Captured</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[1000px] md:h-[800px]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative overflow-hidden group ${img.span}`}
            >
              <img 
                src={img.src} 
                alt="Event moment" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 border border-white/5 group-hover:border-gold/30 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
