'use client';

import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  icon: LucideIcon;
  title: string;
  value: string | number;
  subtext?: string;
  loading?: boolean;
}

export const StatCard: React.FC<StatCardProps> = ({
  icon: Icon,
  title,
  value,
  subtext,
  loading = false,
}) => {
  if (loading) {
    return (
      <div className="p-5 bg-white border border-[#e9e9e7] rounded-xl animate-pulse">
        <div className="flex justify-between items-start">
          <div className="w-20 h-3 bg-[#efefed] rounded"></div>
          <div className="w-7 h-7 bg-[#efefed] rounded"></div>
        </div>
        <div className="w-12 h-6 bg-[#efefed] rounded mt-4"></div>
        <div className="w-24 h-2.5 bg-[#efefed] rounded mt-2"></div>
      </div>
    );
  }

  return (
    <div className="p-5 bg-white border border-[#e9e9e7] shadow-xs hover:border-[#dfdfde] hover:bg-[#f7f7f5]/30 transition-all rounded-xl flex flex-col justify-between min-h-[120px]">
      <div className="flex justify-between items-start">
        <span className="text-[10px] font-bold text-[#7c7b77] tracking-wider uppercase">{title}</span>
        <div className="p-1.5 rounded bg-[#f7f7f5] text-[#7c7b77] border border-[#e9e9e7] flex-shrink-0">
          <Icon className="w-4 h-4" />
        </div>
      </div>
      
      <div className="mt-2">
        <span className="text-2xl font-extrabold text-[#37352f] tracking-tight leading-none">{value}</span>
        {subtext && (
          <p className="mt-1.5 text-[11px] text-[#7c7b77] font-semibold truncate" title={subtext}>
            {subtext}
          </p>
        )}
      </div>
    </div>
  );
};
