import React from 'react';
import { Verified, ChevronRight, PlusCircle } from 'lucide-react';
import { Member } from '../types';
import { cn } from '../lib/utils';

interface MemberCardProps extends Member {
  featured?: boolean;
}

export const MemberCard: React.FC<MemberCardProps> = ({ name, imageUrl, status, department, isVerified, featured }) => {
  if (featured) {
    return (
      <div className="col-span-1 md:col-span-2 bg-surface-container-low p-6 rounded-2xl flex items-center justify-between group hover:bg-surface-container transition-all cursor-pointer border border-white/5">
        <div className="flex items-center gap-6">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl overflow-hidden ring-2 ring-primary/20">
              <img src={imageUrl} alt={name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            {isVerified && (
              <div className="absolute -bottom-2 -right-2 bg-primary text-on-primary p-1 rounded-lg">
                <Verified size={14} fill="currentColor" />
              </div>
            )}
          </div>
          <div>
            <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{name}</h3>
            <p className="text-on-surface-variant text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              {status} • {department}
            </p>
          </div>
        </div>
        <ChevronRight className="text-on-surface-variant group-hover:translate-x-1 transition-transform" />
      </div>
    );
  }

  return (
    <div className="bg-surface-container-low p-5 rounded-xl flex items-center gap-4 hover:bg-surface-container-high transition-colors cursor-pointer group border border-white/5">
      <div className="w-14 h-14 rounded-full overflow-hidden bg-surface-container-high">
        <img src={imageUrl} alt={name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      </div>
      <div className="flex-1">
        <h4 className="font-bold text-white">{name}</h4>
        <p className="text-xs text-on-surface-variant">{status} • {department}</p>
      </div>
      <PlusCircle className="text-outline-variant opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
    </div>
  );
};
