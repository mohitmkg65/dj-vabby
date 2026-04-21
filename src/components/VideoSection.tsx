/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, X, Youtube } from 'lucide-react';

const videos = [
  {
    id: 'dQw4w9WgXcQ', // Placeholder ID
    title: 'Live at Xclusive Pune',
    venue: 'Pune, India',
    thumbnail: 'https://picsum.photos/seed/pune-live/800/450'
  },
  {
    id: 'dQw4w9WgXcQ',
    title: 'Sundowner Sets: Goa Edition',
    venue: 'Goa Coast',
    thumbnail: 'https://picsum.photos/seed/goa-set/800/450'
  }
];

export default function VideoSection() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <section id="videos" className="py-24 bg-luxury-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="font-alt text-[10px] uppercase tracking-[0.6em] text-gold/60 mb-4 block">
            Auditory & Visual Journey
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6 italic font-serif font-light">
            Live Performances <span className="not-italic font-display text-white">& Sets</span>
          </h2>
          <div className="h-1 w-20 bg-gold mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {videos.map((vid, index) => (
            <motion.div
              key={vid.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative cursor-pointer"
              onClick={() => setActiveVideo(vid.id)}
            >
              {/* Thumbnail Container */}
              <div className="relative aspect-video overflow-hidden border border-white/10 group-hover:border-gold/30 transition-colors duration-500">
                <img 
                  src={vid.thumbnail} 
                  alt={vid.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-luxury-black/40 group-hover:bg-luxury-black/20 transition-colors duration-500" />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    className="w-16 h-16 rounded-full bg-gold flex items-center justify-center text-black shadow-2xl"
                  >
                    <Play size={24} fill="currentColor" />
                  </motion.div>
                </div>

                {/* Info Text */}
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-xs font-alt uppercase tracking-widest text-gold mb-1 font-bold">{vid.venue}</p>
                  <h3 className="text-xl md:text-2xl font-display">{vid.title}</h3>
                </div>

                {/* Fancy Border Animation Effect on Hover */}
                <div className="absolute inset-0 border border-gold opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none translate-x-3 translate-y-3 -z-10" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <motion.a
            href="https://youtube.com"
            target="_blank"
            whileHover={{ y: -2 }}
            className="inline-flex items-center gap-3 px-8 py-4 border border-white/10 hover:border-gold/40 text-sm font-alt uppercase tracking-[0.2em] transition-all"
          >
            <Youtube size={18} className="text-red-500" />
            View More on YouTube
          </motion.a>
        </div>
      </div>

      {/* Video Modal Lighbox */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-black/95 backdrop-blur-xl"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-6xl aspect-video bg-black shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setActiveVideo(null)}
                className="absolute -top-12 right-0 text-white/70 hover:text-white flex items-center gap-2 group"
              >
                <span className="text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Close</span>
                <X size={24} />
              </button>
              
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`}
                className="w-full h-full"
                frameBorder="0"
                allow="autoplay; encrypted-media"
                allowFullScreen
                title="Performance Video"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
