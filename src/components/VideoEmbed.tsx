import React from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';

export const VideoEmbed: React.FC = () => {
  return (
    <section className="py-24 max-w-5xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative group aspect-video bg-starship-grey overflow-hidden border border-white/10 rounded-sm"
      >
        <iframe
          className="absolute inset-0 w-full h-full grayscale-[0.5] contrast-[1.1]"
          src="https://www.youtube.com/embed/9X566rFmZfM?autoplay=0&mute=0&controls=1&rel=0&modestbranding=1"
          title="Tesla Strategic Update"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
        <div className="absolute inset-0 bg-space-black/20 pointer-events-none group-hover:bg-space-black/0 transition-colors" />
        
        <div className="absolute bottom-6 left-6 flex items-center gap-4 pointer-events-none">
          <div className="bg-tesla-red p-3 text-white">
            <Play className="w-5 h-5 fill-current" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-white/50 mb-1">Satellite Feed</p>
            <p className="text-sm font-display font-medium">Model S & X Performance Review</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
