import React from 'react';
import { Twitter, Instagram, Youtube, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-white/5 bg-space-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 text-white/40 font-display font-medium text-sm tracking-tighter">
            <span className="uppercase italic">SpaceX</span>
            <div className="w-[1px] h-4 bg-white/10" />
            <span className="uppercase">Tesla</span>
            <span className="ml-4 font-sans text-[10px] tracking-widest font-normal">© 2026 ALPHA NODE INITIATIVE</span>
          </div>

          <div className="flex items-center gap-8">
            <a href="#" className="text-white/40 hover:text-white transition-colors text-[10px] uppercase tracking-widest">Privacy Policy</a>
            <a href="#" className="text-white/40 hover:text-white transition-colors text-[10px] uppercase tracking-widest">Orbital Terms</a>
            <a href="#" className="text-white/40 hover:text-white transition-colors text-[10px] uppercase tracking-widest">Starlink Status</a>
          </div>

          <div className="flex items-center gap-6 text-white/40">
            <Twitter className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
            <Instagram className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
            <Youtube className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
            <Globe className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>
      </div>
    </footer>
  );
};
