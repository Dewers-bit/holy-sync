import React from 'react';
import { Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const VerseCard: React.FC = () => {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8 p-6 rounded-[2rem] bg-gradient-to-br from-surface-container-low via-surface-container-high to-surface-container-low relative overflow-hidden group border border-white/5"
    >
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-500" />
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles size={14} className="text-primary fill-primary" />
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary">Verse of the Day</span>
        </div>
        <p className="text-xl font-medium italic leading-relaxed text-white mb-4">
          "For I know the plans I have for you," declares the Lord, "plans to prosper you and not to harm you, plans to give you hope and a future."
        </p>
        <div className="flex justify-between items-end">
          <span className="text-sm font-medium text-on-surface-variant">Jeremiah 29:11</span>
          <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold transition-all active:scale-95">
            Share Verse
          </button>
        </div>
      </div>
    </motion.section>
  );
};
