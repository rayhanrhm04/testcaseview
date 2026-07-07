'use client';

import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  isDestructive?: boolean;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  title,
  message,
  confirmLabel = 'Konfirmasi',
  cancelLabel = 'Batal',
  onConfirm,
  onCancel,
  isDestructive = true,
}) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/15 backdrop-blur-xs transition-opacity"
      style={{ animation: 'fadeIn 0.15s ease-out forwards' }}
    >
      <div 
        className="w-full max-w-sm bg-white border border-[#e9e9e7] rounded-xl p-5 shadow-2xl text-[#37352f]"
        style={{ animation: 'scaleUp 0.15s cubic-bezier(0.16, 1, 0.3, 1) forwards' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-3.5">
          <div className={`p-2 rounded flex-shrink-0 ${isDestructive ? 'bg-rose-50 text-rose-600 border border-rose-100' : 'bg-indigo-50 text-indigo-600 border border-indigo-100'}`}>
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-xs font-bold text-[#37352f]">{title}</h3>
            <p className="mt-1.5 text-[11px] text-[#7c7b77] leading-relaxed font-semibold">{message}</p>
          </div>
        </div>

        <div className="mt-5 flex justify-end gap-2.5 text-[10px]">
          <button
            type="button"
            onClick={onCancel}
            className="px-3 py-1.5 font-bold rounded bg-white hover:bg-[#f7f7f5] text-[#37352f] border border-[#dfdfde] transition-all shadow-xs"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`px-3 py-1.5 font-bold rounded text-white transition-all shadow-xs ${
              isDestructive 
                ? 'bg-rose-600 hover:bg-rose-500 active:bg-rose-700' 
                : 'bg-[#37352f] hover:bg-[#37352f]/90 active:bg-[#37352f]'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleUp {
          from { transform: scale(0.97); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};
