'use client';

import React from 'react';
import { LucideIcon } from 'lucide-react';
import Link from 'next/link';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  onActionClick?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  actionHref,
  onActionClick,
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 md:p-12 border border-[#e9e9e7] rounded-xl bg-[#f7f7f5]/30">
      {/* Notion style illustration */}
      <img
        src="/empty.png"
        alt="Empty Workspace illustration"
        className="w-44 h-44 object-contain mb-4 select-none filter contrast-[1.05]"
      />
      <h3 className="text-sm font-bold text-[#37352f]">{title}</h3>
      <p className="mt-1.5 text-xs text-[#7c7b77] max-w-sm leading-relaxed font-semibold">{description}</p>
      
      {(actionLabel && (actionHref || onActionClick)) && (
        <div className="mt-5">
          {actionHref ? (
            <Link
              href={actionHref}
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-bold rounded bg-[#37352f] hover:bg-[#37352f]/90 active:bg-[#37352f] text-white transition-all shadow-xs"
            >
              {actionLabel}
            </Link>
          ) : (
            <button
              onClick={onActionClick}
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-bold rounded bg-[#37352f] hover:bg-[#37352f]/90 active:bg-[#37352f] text-white transition-all shadow-xs"
            >
              {actionLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
