import React from 'react';
import { motion } from 'motion/react';
import { BadgeCheck, MessageCircle, Repeat2, Heart, Share } from 'lucide-react';
import { COMMENTS } from '../constants';

export const SocialFeed: React.FC = () => {
  return (
    <section className="py-24 bg-white/[0.02]">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-tesla-red font-mono text-sm uppercase tracking-[0.3em] mb-2 font-semibold">Pulse</p>
          <h2 className="text-4xl font-display font-medium">Verified Logistics Updates</h2>
        </div>

        <div className="space-y-6">
          {COMMENTS.map((comment, index) => (
            <motion.div
              key={comment.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 border-white/5"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center font-display border border-white/10">
                  {comment.user[0]}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-1 mb-1">
                    <span className="font-semibold text-sm">{comment.user}</span>
                    <BadgeCheck className="w-4 h-4 text-tesla-red fill-tesla-red/10" />
                    <span className="text-xs text-white/40 ml-1">{comment.handle}</span>
                    <span className="text-xs text-white/40 ml-auto">{comment.timestamp}</span>
                  </div>
                  <p className="text-sm text-white/80 leading-relaxed mb-4">
                    {comment.text}
                  </p>
                  <div className="flex items-center gap-6 text-white/40">
                    <button className="flex items-center gap-1.5 hover:text-white transition-colors">
                      <MessageCircle className="w-4 h-4" />
                      <span className="text-xs">12</span>
                    </button>
                    <button className="flex items-center gap-1.5 hover:text-white transition-colors">
                      <Repeat2 className="w-4 h-4" />
                      <span className="text-xs">8</span>
                    </button>
                    <button className="flex items-center gap-1.5 hover:text-tesla-red transition-colors">
                      <Heart className="w-4 h-4" />
                      <span className="text-xs">142</span>
                    </button>
                    <button className="flex items-center gap-1.5 hover:text-white transition-colors ml-auto">
                      <Share className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
            <button className="text-xs uppercase tracking-widest text-tesla-red font-semibold hover:opacity-80 transition-all underline underline-offset-8">
                View All Public Logs
            </button>
        </div>
      </div>
    </section>
  );
};
