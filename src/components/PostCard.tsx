import React from 'react';
import { MoreHorizontal, Heart, MessageCircle, Send, Bookmark } from 'lucide-react';
import { Post } from '../types';
import { motion } from 'motion/react';

export const PostCard: React.FC<Post> = ({ author, content, imageUrl, likes, comments, timestamp }) => {
  return (
    <motion.article 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="bg-surface-container-low rounded-[1.5rem] overflow-hidden border border-white/5"
    >
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden">
            <img src={author.imageUrl} alt={author.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">{author.name}</h3>
            <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">{author.campus}</p>
          </div>
        </div>
        <button className="text-on-surface-variant hover:text-white">
          <MoreHorizontal size={20} />
        </button>
      </div>

      {imageUrl && (
        <div className="relative aspect-square">
          <img src={imageUrl} alt="Post content" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <div className="absolute bottom-4 right-4">
            <span className="bg-surface/60 backdrop-blur-md text-[10px] px-2 py-1 rounded-md text-white">1/3</span>
          </div>
        </div>
      )}

      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-5">
            <button className="group flex items-center gap-1.5 transition-all">
              <Heart size={24} className="text-white group-hover:text-primary transition-colors" />
              <span className="text-xs font-bold text-on-surface">{likes.toLocaleString()}</span>
            </button>
            <button className="flex items-center gap-1.5 text-on-surface-variant hover:text-white">
              <MessageCircle size={24} />
              <span className="text-xs font-bold">{comments}</span>
            </button>
            <button className="text-on-surface-variant hover:text-white">
              <Send size={24} />
            </button>
          </div>
          <button className="text-on-surface-variant hover:text-white">
            <Bookmark size={24} />
          </button>
        </div>
        <div className="space-y-2">
          <p className="text-sm text-on-surface leading-relaxed">
            <span className="font-bold mr-1">{author.name}</span> {content}
          </p>
          <button className="text-sm text-on-surface-variant">View all {comments} comments</button>
          <p className="text-[10px] text-outline-variant uppercase tracking-widest font-medium">{timestamp}</p>
        </div>
      </div>
    </motion.article>
  );
};
