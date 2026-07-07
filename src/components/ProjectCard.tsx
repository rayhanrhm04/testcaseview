'use client';

import React from 'react';
import Link from 'next/link';
import { Trash2, Calendar, FileText, Globe } from 'lucide-react';
import { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  onDelete: (id: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onDelete }) => {
  const formattedDate = new Date(project.importDate).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onDelete(project.id);
  };

  return (
    <div className="flex flex-col bg-white border border-[#e9e9e7] rounded-xl p-5 shadow-xs hover:border-[#dfdfde] hover:bg-[#f7f7f5]/20 hover:shadow-sm transition-all duration-200 justify-between min-h-[200px]">
      {/* Header Row */}
      <div className="flex justify-between items-start gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="text-2xl flex-shrink-0">
            📂
          </div>
          <div className="min-w-0">
            <h3 className="text-xs font-bold text-[#37352f] truncate leading-snug" title={project.name}>
              {project.name}
            </h3>
            {project.code && (
              <span className="inline-block mt-1 text-[9px] font-black text-[#7c7b77] bg-[#f7f7f5] px-1.5 py-0.5 rounded border border-[#e9e9e7] uppercase tracking-wider">
                {project.code}
              </span>
            )}
          </div>
        </div>
        
        <button
          onClick={handleDeleteClick}
          className="p-1 rounded text-[#7c7b77] hover:text-rose-500 hover:bg-rose-50 transition-colors border border-transparent hover:border-rose-100"
          title="Hapus Project"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-2 gap-4 mt-4 border-y border-[#e9e9e7] py-3 text-[11px] font-semibold text-[#7c7b77]">
        <div className="flex items-center gap-1.5 min-w-0">
          <FileText className="w-3.5 h-3.5 text-[#7c7b77] flex-shrink-0" />
          <div className="min-w-0">
            <span className="block text-[8px] font-bold text-[#7c7b77]/70 uppercase tracking-widest">Test Cases</span>
            <span className="text-xs font-black text-[#37352f]">{project.totalTestCases}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-1.5 min-w-0">
          <Globe className="w-3.5 h-3.5 text-[#7c7b77] flex-shrink-0" />
          <div className="min-w-0">
            <span className="block text-[8px] font-bold text-[#7c7b77]/70 uppercase tracking-widest">Sumber</span>
            <span className="text-xs font-bold text-[#37352f] truncate block">
              {project.source === 'qase' ? 'Qase.io' : 'Custom JSON'}
            </span>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex items-center justify-between gap-4 mt-4 text-[11px]">
        <div className="flex items-center gap-1 text-[#7c7b77] font-semibold">
          <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
          <span>{formattedDate}</span>
        </div>
        
        <Link
          href={`/projects/${project.id}`}
          className="px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider bg-white border border-[#dfdfde] hover:bg-[#f7f7f5] text-[#37352f] rounded transition-all shadow-xs"
        >
          Buka Workspace
        </Link>
      </div>
    </div>
  );
};
