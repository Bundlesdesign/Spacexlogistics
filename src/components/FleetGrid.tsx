import React from 'react';
import { motion } from 'motion/react';
import { Battery, Shield, Zap, Info } from 'lucide-react';
import { VEHICLES } from '../constants';
import { Vehicle } from '../types';

interface FleetGridProps {
  onSelect: (model: string) => void;
}

export const FleetGrid: React.FC<FleetGridProps> = ({ onSelect }) => {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <p className="text-tesla-red font-mono text-sm uppercase tracking-[0.3em] mb-2 font-semibold">Inventory</p>
          <h2 className="text-4xl font-display font-medium">The 2025-2026 Fleet</h2>
        </div>
        <p className="text-white/40 max-w-sm text-sm">
          Propulsion systems synchronized with Starlink V3. Localized sustainable living grants included with every assignment.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {VEHICLES.map((vehicle, index) => (
          <VehicleCard key={vehicle.id} vehicle={vehicle} index={index} onSelect={() => onSelect(vehicle.name)} />
        ))}
      </div>
    </section>
  );
};

const VehicleCard: React.FC<{ vehicle: Vehicle; index: number; onSelect: () => void }> = ({ vehicle, index, onSelect }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="glass-card group overflow-hidden flex flex-col"
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={vehicle.image} 
          alt={vehicle.name} 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 bg-white/10 backdrop-blur-md px-3 py-1 flex items-center gap-2 border border-white/10">
          <div className="w-1.5 h-1.5 rounded-full bg-tesla-red animate-pulse" />
          <span className="text-[10px] font-mono uppercase tracking-widest text-white">Live Stock: Only {vehicle.stock} Units Remaining</span>
        </div>
      </div>

      <div className="p-8 flex-1 flex flex-col">
        <h3 className="text-2xl font-display mb-3">{vehicle.name}</h3>
        <p className="text-white/50 text-sm mb-6 leading-relaxed flex-1">
          {vehicle.description}
        </p>

        <div className="grid grid-cols-3 gap-4 py-6 border-y border-white/5 mb-8">
          <div className="text-center">
            <p className="text-[10px] uppercase tracking-widest text-white/30 mb-1">Range</p>
            <p className="text-xs font-mono font-medium">{vehicle.specs.range}</p>
          </div>
          <div className="text-center">
            <p className="text-[10px] uppercase tracking-widest text-white/30 mb-1">Highlight</p>
            <p className="text-xs font-mono font-medium">{vehicle.specs.feature}</p>
          </div>
          <div className="text-center">
            <p className="text-[10px] uppercase tracking-widest text-white/30 mb-1">Finish</p>
            <p className="text-xs font-mono font-medium">{vehicle.specs.finish}</p>
          </div>
        </div>

        <button 
          onClick={onSelect}
          className="w-full py-4 border border-white/20 hover:border-tesla-red hover:bg-tesla-red/10 transition-all text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 group"
        >
          Select for Fulfillment
          <Zap className="w-3 h-3 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </motion.div>
  );
};
