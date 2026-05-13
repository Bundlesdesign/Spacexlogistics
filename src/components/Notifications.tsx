import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Package } from 'lucide-react';
import { NAMES, CITIES } from '../constants';

export const Notifications: React.FC = () => {
  const [notification, setNotification] = useState<{ id: number; text: string } | null>(null);

  useEffect(() => {
    const generateNotification = () => {
      const name = NAMES[Math.floor(Math.random() * NAMES.length)];
      const city = CITIES[Math.floor(Math.random() * CITIES.length)];
      const unit = Math.floor(Math.random() * 9000) + 1000;
      
      const messages = [
        `Unit #99${unit} (2026 Model S) successfully assigned to ${name} in ${city}. Shipping Status: Pending Port Dispatch.`,
        `Success: ${name} from ${city} just claimed a $50,000 grant and 2026 Model Y.`
      ];
      
      setNotification({
        id: Date.now(),
        text: messages[Math.floor(Math.random() * messages.length)]
      });

      setTimeout(() => setNotification(null), 5000);
    };

    const interval = setInterval(generateNotification, 12000);
    // Initial notification after 3 seconds
    const initialTimeout = setTimeout(generateNotification, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(initialTimeout);
    };
  }, []);

  return (
    <div className="fixed top-6 right-6 z-50 pointer-events-none sm:w-96 w-full px-6 sm:px-0">
      <AnimatePresence mode="wait">
        {notification && (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.9 }}
            className="glass-card p-4 flex items-start gap-4 shadow-2xl"
          >
            <div className="bg-tesla-red/10 p-2 rounded-full">
              {notification.text.includes('Grant') ? 
                <CheckCircle2 className="w-5 h-5 text-tesla-red" /> : 
                <Package className="w-5 h-5 text-tesla-red" />
              }
            </div>
            <div className="flex-1">
              <p className="text-xs font-mono text-white/50 uppercase tracking-widest mb-1">Live Update</p>
              <p className="text-sm leading-relaxed font-sans">{notification.text}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
