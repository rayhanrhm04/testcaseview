'use client';

import React from 'react';
import { X, Calendar, User, Tag, Layers, Settings, Eye, HelpCircle, Database } from 'lucide-react';
import { TestCase } from '@/types';

interface TestcaseDetailDrawerProps {
  testCase: TestCase | null;
  isOpen: boolean;
  onClose: () => void;
}

export const TestcaseDetailDrawer: React.FC<TestcaseDetailDrawerProps> = ({
  testCase,
  isOpen,
  onClose,
}) => {
  if (!testCase || !isOpen) return null;

  const getPriorityBadge = (priority: string) => {
    const map: Record<string, string> = {
      high: 'bg-rose-50 text-rose-750 border-rose-100',
      medium: 'bg-amber-50 text-amber-755 border-amber-100',
      low: 'bg-emerald-50 text-emerald-750 border-emerald-100',
    };
    return map[priority.toLowerCase()] || 'bg-zinc-100 text-zinc-650 border-zinc-200';
  };

  const getStatusBadge = (status: string) => {
    const map: Record<string, string> = {
      actual: 'bg-emerald-50 text-emerald-750 border-emerald-100',
      draft: 'bg-sky-50 text-sky-750 border-sky-100',
      deprecated: 'bg-zinc-100 text-zinc-500 border-zinc-200',
    };
    return map[status.toLowerCase()] || 'bg-zinc-100 text-zinc-500 border-zinc-250';
  };

  const formattedDate = new Date(testCase.updatedAt).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop overlay */}
      <div
        className="fixed inset-0 bg-black/15 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        style={{ animation: 'fadeIn 0.15s ease-out forwards' }}
      />

      {/* Notion Side Peek Drawer Panel */}
      <div
        className="relative w-full max-w-2xl bg-white border-l border-[#e9e9e7] h-full flex flex-col shadow-xl text-[#37352f] z-10"
        style={{ animation: 'slideInRight 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards' }}
      >
        {/* Header Toolbar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#e9e9e7] flex-shrink-0 bg-[#f7f7f5]/40">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black tracking-wider text-[#7c7b77] bg-[#efefed] px-2 py-0.5 rounded border border-[#e9e9e7] uppercase">
              {testCase.id}
            </span>
            <span className="text-[9px] font-bold text-[#7c7b77] uppercase tracking-widest">Test Case Spec</span>
          </div>
          
          <button
            onClick={onClose}
            className="p-1.5 rounded hover:bg-[#efefed] text-[#7c7b77] hover:text-[#37352f] transition-colors border border-transparent hover:border-[#dfdfde]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable details container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Page Title & Breadcrumbs */}
          <div>
            <h2 className="text-xl font-extrabold text-[#37352f] leading-snug tracking-tight">{testCase.title}</h2>
            {testCase.suite && (
              <p className="mt-2 text-xs text-[#7c7b77] font-semibold flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-indigo-500" />
                <span>{testCase.suite}</span>
              </p>
            )}
          </div>

          {/* Notion Database Properties Grid (Minimalist list style) */}
          <div className="bg-[#f7f7f5]/55 border border-[#e9e9e7] p-4 rounded-xl space-y-3.5 text-xs text-[#37352f]">
            {/* Priority */}
            <div className="flex items-center">
              <span className="w-24 font-semibold text-[#7c7b77] flex items-center gap-1.5">
                <span className="text-[10px]">🏷️</span> Priority
              </span>
              <span className={`inline-block px-2 py-0.5 text-[9px] font-bold uppercase rounded border ${getPriorityBadge(testCase.priority)}`}>
                {testCase.priority}
              </span>
            </div>

            {/* Severity */}
            <div className="flex items-center">
              <span className="w-24 font-semibold text-[#7c7b77] flex items-center gap-1.5">
                <span className="text-[10px]">⚠️</span> Severity
              </span>
              <span className="text-xs font-bold text-[#37352f] uppercase tracking-wide">{testCase.severity}</span>
            </div>

            {/* Status */}
            <div className="flex items-center">
              <span className="w-24 font-semibold text-[#7c7b77] flex items-center gap-1.5">
                <span className="text-[10px]">🔍</span> Status
              </span>
              <span className={`inline-block px-2 py-0.5 text-[9px] font-bold uppercase rounded border ${getStatusBadge(testCase.status)}`}>
                {testCase.status}
              </span>
            </div>

            {/* Type */}
            <div className="flex items-center">
              <span className="w-24 font-semibold text-[#7c7b77] flex items-center gap-1.5">
                <span className="text-[10px]">⚙️</span> Type
              </span>
              <span className="text-xs font-bold text-[#37352f] uppercase tracking-wide">{testCase.type}</span>
            </div>

            {/* Automation */}
            <div className="flex items-center border-t border-[#e9e9e7] pt-3 mt-1.5">
              <span className="w-24 font-semibold text-[#7c7b77] flex items-center gap-1.5">
                <span className="text-[10px]">🤖</span> Automation
              </span>
              <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-150 px-2 py-0.5 rounded uppercase tracking-wider">
                {testCase.automation}
              </span>
            </div>
          </div>

          {/* Description Block */}
          {testCase.description && (
            <div className="space-y-2">
              <h3 className="text-[10px] font-bold text-[#7c7b77] uppercase tracking-widest flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-indigo-500" />
                <span>Description</span>
              </h3>
              <div className="text-xs text-[#37352f] leading-relaxed bg-[#f7f7f5]/30 p-4 rounded-xl border border-[#e9e9e7] whitespace-pre-wrap font-semibold">
                {testCase.description}
              </div>
            </div>
          )}

          {/* Precondition Block */}
          {testCase.precondition && (
            <div className="space-y-2">
              <h3 className="text-[10px] font-bold text-[#7c7b77] uppercase tracking-widest flex items-center gap-1.5">
                <Settings className="w-3.5 h-3.5 text-indigo-500" />
                <span>Preconditions</span>
              </h3>
              <div className="text-xs text-[#37352f] leading-relaxed bg-[#f7f7f5]/30 p-4 rounded-xl border border-[#e9e9e7] whitespace-pre-wrap font-semibold">
                {testCase.precondition}
              </div>
            </div>
          )}

          {/* Expected Result Block */}
          {testCase.expectedResult && testCase.steps.length === 0 && (
            <div className="space-y-2">
              <h3 className="text-[10px] font-bold text-[#7c7b77] uppercase tracking-widest flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-indigo-500" />
                <span>Expected Result</span>
              </h3>
              <div className="text-xs text-emerald-800 leading-relaxed bg-emerald-50/40 p-4 rounded-xl border border-emerald-200/60 whitespace-pre-wrap font-semibold">
                {testCase.expectedResult}
              </div>
            </div>
          )}

          {/* Test Data Block */}
          {testCase.testData && (
            <div className="space-y-2">
              <h3 className="text-[10px] font-bold text-[#7c7b77] uppercase tracking-widest flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-indigo-500" />
                <span>Test Data</span>
              </h3>
              <div className="text-xs text-[#37352f] leading-relaxed bg-[#f7f7f5]/30 p-4 rounded-xl border border-[#e9e9e7] whitespace-pre-wrap font-mono font-semibold">
                {testCase.testData}
              </div>
            </div>
          )}

          {/* Steps Table */}
          {testCase.steps && testCase.steps.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-[10px] font-bold text-[#7c7b77] uppercase tracking-widest">Action Steps</h3>
              <div className="overflow-hidden border border-[#e9e9e7] rounded-xl bg-white">
                <table className="w-full text-left border-collapse text-[11px] text-[#37352f]">
                  <thead>
                    <tr className="bg-[#f7f7f5] text-[#7c7b77] border-b border-[#e9e9e7] font-semibold uppercase tracking-wider">
                      <th className="px-4 py-2 w-12 text-center border-r border-[#e9e9e7]">Step</th>
                      <th className="px-4 py-2 border-r border-[#e9e9e7]">Action Description</th>
                      <th className="px-4 py-2 border-r border-[#e9e9e7]">Test Data</th>
                      <th className="px-4 py-2">Expected Outcome</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e9e9e7] font-medium">
                    {testCase.steps.map((step) => (
                      <tr key={step.stepNumber} className="hover:bg-[#f7f7f5]/40 transition-colors">
                        <td className="px-4 py-2.5 font-bold text-indigo-600 text-center border-r border-[#e9e9e7]">{step.stepNumber}</td>
                        <td className="px-4 py-2.5 whitespace-pre-wrap leading-relaxed border-r border-[#e9e9e7]">{step.action}</td>
                        <td className="px-4 py-2.5 border-r border-[#e9e9e7] font-mono text-[10px]">
                          {step.testData ? (
                            <span className="inline-block px-1.5 py-0.5 bg-blue-50 border border-blue-100 text-blue-700 rounded font-semibold">
                              {step.testData}
                            </span>
                          ) : (
                            <span className="text-[#7c7b77] font-normal">-</span>
                          )}
                        </td>
                        <td className="px-4 py-2.5 text-[#7c7b77] whitespace-pre-wrap leading-relaxed">{step.expectedResult || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Overall Expected Result */}
          {testCase.expectedResult && testCase.steps.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-[10px] font-bold text-[#7c7b77] uppercase tracking-widest flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-indigo-500" />
                <span>Overall Expected Result</span>
              </h3>
              <div className="text-xs text-emerald-800 leading-relaxed bg-emerald-50/40 p-4 rounded-xl border border-emerald-200/60 whitespace-pre-wrap font-semibold">
                {testCase.expectedResult}
              </div>
            </div>
          )}

          {/* Tag Badges */}
          {testCase.tags && testCase.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#e9e9e7]">
              <Tag className="w-3.5 h-3.5 text-[#7c7b77] mt-0.5 flex-shrink-0" />
              {testCase.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-[9px] font-bold bg-[#f7f7f5] text-[#7c7b77] rounded border border-[#e9e9e7]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Footer info banner */}
        <div className="px-6 py-3.5 border-t border-[#e9e9e7] flex items-center justify-between flex-shrink-0 bg-[#f7f7f5]/30 text-[10px] text-[#7c7b77] font-bold tracking-wider uppercase">
          <div className="flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-slate-400" />
            <span>Author: {testCase.createdBy}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>Updated: {formattedDate}</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
};
