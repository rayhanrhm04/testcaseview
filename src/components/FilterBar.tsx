'use client';

import React from 'react';
import { Search, RotateCcw } from 'lucide-react';
import { FilterState } from '@/types';

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  priorityOptions: string[];
  typeOptions: string[];
  statusOptions: string[];
  automationOptions: string[];
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  onFilterChange,
  priorityOptions,
  typeOptions,
  statusOptions,
  automationOptions,
}) => {
  const handleChange = (key: keyof FilterState, value: any) => {
    onFilterChange({
      ...filters,
      [key]: value,
      page: 1,
    });
  };

  const handleReset = () => {
    onFilterChange({
      search: '',
      priority: '',
      type: '',
      status: '',
      automation: '',
      sortBy: '',
      sortOrder: 'asc',
      page: 1,
      pageSize: filters.pageSize,
    });
  };

  return (
    <div className="bg-white border border-[#e9e9e7] rounded-xl p-4 md:p-5 mb-5 shadow-xs space-y-4 text-[#37352f]">
      {/* Search Input and Reset Button */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7c7b77]" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => handleChange('search', e.target.value)}
            placeholder="Cari ID, judul, atau deskripsi..."
            className="w-full bg-[#f7f7f5] border border-[#e9e9e7] focus:border-[#7c7b77] focus:ring-0 text-xs pl-9 pr-4 py-2 rounded-lg text-[#37352f] placeholder-slate-450 transition-all outline-none"
          />
        </div>
        
        <button
          onClick={handleReset}
          className="flex items-center justify-center gap-1.5 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#7c7b77] bg-white hover:bg-[#f7f7f5] border border-[#dfdfde] rounded-lg transition-all"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset Filter</span>
        </button>
      </div>

      {/* Select Filter Menus */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {/* Priority */}
        <div className="flex flex-col gap-1">
          <label className="text-[9px] font-black text-[#7c7b77] uppercase tracking-wider">Priority</label>
          <select
            value={filters.priority}
            onChange={(e) => handleChange('priority', e.target.value)}
            className="w-full bg-white border border-[#e9e9e7] focus:border-[#7c7b77] text-xs px-2.5 py-1.5 rounded-lg text-[#37352f] outline-none cursor-pointer hover:bg-[#f7f7f5] transition-colors"
          >
            <option value="">Semua Priority</option>
            {priorityOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt.toUpperCase()}
              </option>
            ))}
          </select>
        </div>

        {/* Type */}
        <div className="flex flex-col gap-1">
          <label className="text-[9px] font-black text-[#7c7b77] uppercase tracking-wider">Type</label>
          <select
            value={filters.type}
            onChange={(e) => handleChange('type', e.target.value)}
            className="w-full bg-white border border-[#e9e9e7] focus:border-[#7c7b77] text-xs px-2.5 py-1.5 rounded-lg text-[#37352f] outline-none cursor-pointer hover:bg-[#f7f7f5] transition-colors"
          >
            <option value="">Semua Type</option>
            {typeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt.toUpperCase()}
              </option>
            ))}
          </select>
        </div>

        {/* Status */}
        <div className="flex flex-col gap-1">
          <label className="text-[9px] font-black text-[#7c7b77] uppercase tracking-wider">Status</label>
          <select
            value={filters.status}
            onChange={(e) => handleChange('status', e.target.value)}
            className="w-full bg-white border border-[#e9e9e7] focus:border-[#7c7b77] text-xs px-2.5 py-1.5 rounded-lg text-[#37352f] outline-none cursor-pointer hover:bg-[#f7f7f5] transition-colors"
          >
            <option value="">Semua Status</option>
            {statusOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt.toUpperCase()}
              </option>
            ))}
          </select>
        </div>

        {/* Automation */}
        <div className="flex flex-col gap-1">
          <label className="text-[9px] font-black text-[#7c7b77] uppercase tracking-wider">Automation</label>
          <select
            value={filters.automation}
            onChange={(e) => handleChange('automation', e.target.value)}
            className="w-full bg-white border border-[#e9e9e7] focus:border-[#7c7b77] text-xs px-2.5 py-1.5 rounded-lg text-[#37352f] outline-none cursor-pointer hover:bg-[#f7f7f5] transition-colors"
          >
            <option value="">Semua Automation</option>
            {automationOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
