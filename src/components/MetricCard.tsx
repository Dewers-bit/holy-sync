import React from 'react';
import * as Icons from 'lucide-react';
import { Metric } from '../types';
import { cn } from '../lib/utils';

export const MetricCard: React.FC<Metric> = ({ label, value, change, trend, icon, color }) => {
  const IconComponent = (Icons as any)[icon];

  return (
    <div className="bg-surface-container-low p-6 rounded-xl flex flex-col justify-between h-40 group hover:bg-surface-container-high transition-colors border border-white/5">
      <div className="flex justify-between items-start">
        <span className="text-on-surface-variant text-[10px] uppercase tracking-widest font-bold">{label}</span>
        <div className={cn(
          "p-2 rounded-lg",
          color === 'primary' && "bg-primary/10 text-primary",
          color === 'secondary' && "bg-secondary/10 text-secondary",
          color === 'tertiary' && "bg-tertiary/10 text-tertiary",
          color === 'error' && "bg-red-500/10 text-red-500",
        )}>
          {IconComponent && <IconComponent size={20} />}
        </div>
      </div>
      <div>
        <div className="text-3xl font-bold">{value}</div>
        {change && (
          <div className={cn(
            "text-[10px] flex items-center gap-1 mt-1 font-medium",
            trend === 'up' && "text-primary",
            trend === 'down' && "text-red-500",
            trend === 'stable' && "text-on-surface-variant"
          )}>
            {trend === 'up' && <Icons.TrendingUp size={10} />}
            {trend === 'down' && <Icons.TrendingDown size={10} />}
            {change}
          </div>
        )}
      </div>
    </div>
  );
};
