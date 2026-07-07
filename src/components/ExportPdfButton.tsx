'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Download, ChevronDown, FileText } from 'lucide-react';

interface ExportPdfButtonProps {
  onExport: (type: 'all' | 'filtered' | 'selected') => void;
  selectedCount: number;
  totalFiltered: number;
  totalAll: number;
}

export const ExportPdfButton: React.FC<ExportPdfButtonProps> = ({
  onExport,
  selectedCount,
  totalFiltered,
  totalAll,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleOptionClick = (type: 'all' | 'filtered' | 'selected') => {
    onExport(type);
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <div className="flex items-center">
        <button
          type="button"
          onClick={() => handleOptionClick(selectedCount > 0 ? 'selected' : 'filtered')}
          className="flex items-center gap-1.5 px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider bg-[#37352f] hover:bg-[#37352f]/90 active:bg-[#37352f] text-white rounded-l border-r border-[#37352f]/20 transition-all shadow-xs"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export PDF {selectedCount > 0 ? `(${selectedCount})` : ''}</span>
        </button>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 bg-[#37352f] hover:bg-[#37352f]/90 active:bg-[#37352f] text-white rounded-r transition-all shadow-xs"
          aria-label="Opsi export"
        >
          <ChevronDown className="w-3.5 h-3.5" />
        </button>
      </div>

      {isOpen && (
        <div className="absolute right-0 mt-1.5 w-56 origin-top-right rounded bg-white border border-[#e9e9e7] shadow-xl z-20 overflow-hidden transition-all duration-150 text-[#37352f]">
          <div className="py-1">
            {/* Selected */}
            <button
              onClick={() => handleOptionClick('selected')}
              disabled={selectedCount === 0}
              className={`flex w-full items-center gap-2.5 px-4 py-2 text-[10px] font-bold text-left border-b border-[#e9e9e7]/50 uppercase tracking-wider ${
                selectedCount === 0
                  ? 'text-zinc-350 cursor-not-allowed bg-zinc-50'
                  : 'text-[#37352f] hover:bg-[#f7f7f5] hover:text-[#37352f] transition-colors'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-[#7c7b77]" />
              <span>Export Terpilih ({selectedCount})</span>
            </button>

            {/* Filtered */}
            <button
              onClick={() => handleOptionClick('filtered')}
              className="flex w-full items-center gap-2.5 px-4 py-2 text-[10px] font-bold text-[#37352f] hover:bg-[#f7f7f5] hover:text-[#37352f] text-left border-b border-[#e9e9e7]/50 transition-colors uppercase tracking-wider"
            >
              <FileText className="w-3.5 h-3.5 text-[#7c7b77]" />
              <span>Export Hasil Filter ({totalFiltered})</span>
            </button>

            {/* All */}
            <button
              onClick={() => handleOptionClick('all')}
              className="flex w-full items-center gap-2.5 px-4 py-2 text-[10px] font-bold text-[#37352f] hover:bg-[#f7f7f5] hover:text-[#37352f] text-left transition-colors uppercase tracking-wider"
            >
              <FileText className="w-3.5 h-3.5 text-[#7c7b77]" />
              <span>Export Semua ({totalAll})</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
