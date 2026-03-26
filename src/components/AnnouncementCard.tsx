import React from 'react';
import { Calendar, Heart, MessageCircle, Send, MoreHorizontal, HeartHandshake } from 'lucide-react';
import { Post } from '../types';
import { motion } from 'motion/react';

export const AnnouncementCard: React.FC<Post> = ({ author, content, likes, comments, timestamp }) => {
  return (
    <motion.article 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="bg-surface-container-low rounded-[1.5rem] overflow-hidden border border-white/5"
    >
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center">
            <Calendar size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">{author.name}</h3>
            <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">{author.campus}</p>
          </div>
        </div>
        <button className="text-on-surface-variant">
          <MoreHorizontal size={20} />
        </button>
      </div>

      <div className="bg-surface-container-high mx-4 p-8 rounded-2xl flex flex-col items-center text-center border border-white/5">
        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4">
          <HeartHandshake size={32} className="text-primary" />
        </div>
        <h4 className="text-xl font-bold text-white mb-2">Back to School Drive</h4>
        <p className="text-sm text-on-surface-variant mb-6">{content}</p>
        <button className="w-full py-3 bg-gradient-to-tr from-primary to-primary-container text-on-primary font-bold text-sm rounded-xl transition-all active:scale-95 shadow-lg shadow-primary/20">
          Sign Up to Help
        </button>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-5">
            <button className="group flex items-center gap-1.5 transition-all">
              <Heart size={24} className="text-primary fill-primary" />
              <span className="text-xs font-bold text-on-surface">{likes}</span>
            </button>
            <button className="flex items-center gap-1.5 text-on-surface-variant">
              <MessageCircle size={24} />
              <span className="text-xs font-bold">{comments}</span>
            </button>
            <button className="text-on-surface-variant">
              <Send size={24} />
            </button>
          </div>
        </div>
        <p className="text-[10px] text-outline-variant uppercase tracking-widest font-medium">{timestamp}</p>
      </div>
    </motion.article>
  );
};
