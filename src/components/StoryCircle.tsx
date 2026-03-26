import React from 'react';
import { cn } from '../lib/utils';

interface StoryCircleProps {
  name: string;
  imageUrl: string;
  isLive?: boolean;
}

export const StoryCircle: React.FC<StoryCircleProps> = ({ name, imageUrl, isLive }) => {
  return (
    <div className="flex flex-col items-center gap-1 flex-shrink-0 cursor-pointer group">
      <div className={cn(
        "p-1 rounded-full transition-transform group-hover:scale-105",
        isLive ? "bg-gradient-to-tr from-primary to-secondary" : "bg-outline-variant/30"
      )}>
        <div className="w-16 h-16 rounded-full border-2 border-surface overflow-hidden">
          <img 
            src={imageUrl} 
            alt={name} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
      <span className="text-[10px] text-on-surface-variant font-medium group-hover:text-white transition-colors">
        {name}
      </span>
    </div>
  );
};
