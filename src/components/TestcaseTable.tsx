'use client';

import React from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { TestCase, FilterState } from '@/types';

interface TestcaseTableProps {
  testCases: TestCase[];
  selectedIds: string[];
  onSelectChange: (ids: string[]) => void;
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  totalCount: number;
  onRowClick: (testCase: TestCase) => void;
}

export const TestcaseTable: React.FC<TestcaseTableProps> = ({
  testCases,
  selectedIds,
  onSelectChange,
  filters,
  onFilterChange,
  totalCount,
  onRowClick,
}) => {
  const totalPages = Math.ceil(totalCount / filters.pageSize);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      onFilterChange({ ...filters, page: newPage });
    }
  };

  const handleSort = (field: keyof TestCase) => {
    let order: 'asc' | 'desc' = 'asc';
    if (filters.sortBy === field && filters.sortOrder === 'asc') {
      order = 'desc';
    }
    onFilterChange({
      ...filters,
      sortBy: field,
      sortOrder: order,
      page: 1,
    });
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      const visibleIds = testCases.map((tc) => tc.id);
      const combined = Array.from(new Set([...selectedIds, ...visibleIds]));
      onSelectChange(combined);
    } else {
      const visibleIds = testCases.map((tc) => tc.id);
      const remaining = selectedIds.filter((id) => !visibleIds.includes(id));
      onSelectChange(remaining);
    }
  };

  const handleSelectRow = (id: string, checked: boolean) => {
    if (checked) {
      onSelectChange([...selectedIds, id]);
    } else {
      onSelectChange(selectedIds.filter((x) => x !== id));
    }
  };

  const isAllSelectedOnPage =
    testCases.length > 0 &&
    testCases.every((tc) => selectedIds.includes(tc.id));

  const SortIcon = ({ field }: { field: keyof TestCase }) => {
    if (filters.sortBy !== field) {
      return <ArrowUpDown className="w-3 h-3 ml-1 text-[#7c7b77] opacity-60 flex-shrink-0" />;
    }
    return filters.sortOrder === 'asc' ? (
      <ArrowUp className="w-3 h-3 ml-1 text-indigo-600 flex-shrink-0" />
    ) : (
      <ArrowDown className="w-3 h-3 ml-1 text-indigo-600 flex-shrink-0" />
    );
  };

  const getPriorityBadge = (priority: string) => {
    const map: Record<string, string> = {
      high: 'bg-rose-50 text-rose-700 border-rose-100',
      medium: 'bg-amber-50 text-amber-700 border-amber-100',
      low: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    };
    return map[priority.toLowerCase()] || 'bg-zinc-50 text-zinc-650 border-zinc-150';
  };

  const getStatusBadge = (status: string) => {
    const map: Record<string, string> = {
      actual: 'bg-emerald-50 text-emerald-700 border-emerald-100',
      draft: 'bg-sky-50 text-sky-700 border-sky-100',
      deprecated: 'bg-zinc-100 text-zinc-500 border-zinc-200',
    };
    return map[status.toLowerCase()] || 'bg-zinc-55 text-zinc-500 border-zinc-150';
  };

  return (
    <div className="bg-white border border-[#e9e9e7] rounded-xl shadow-xs overflow-hidden flex flex-col">
      {/* Table block */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-[11px] min-w-[850px] text-[#37352f]">
          <thead>
            <tr className="bg-[#f7f7f5] border-b border-[#e9e9e7] text-[#7c7b77] font-semibold">
              <th className="px-4 py-2.5 w-10 text-center border-r border-[#e9e9e7]">
                <input
                  type="checkbox"
                  checked={isAllSelectedOnPage}
                  onChange={handleSelectAll}
                  className="w-3.5 h-3.5 rounded border-[#dfdfde] bg-white text-[#37352f] focus:ring-[#37352f] cursor-pointer"
                />
              </th>
              
              <th
                onClick={() => handleSort('id')}
                className="px-4 py-2.5 w-24 font-semibold cursor-pointer hover:bg-[#efefed]/65 select-none border-r border-[#e9e9e7]"
              >
                <div className="flex items-center">
                  <span className="text-[10px] mr-1">#</span>
                  <span>ID</span>
                  <SortIcon field="id" />
                </div>
              </th>

              <th
                onClick={() => handleSort('title')}
                className="px-4 py-2.5 font-semibold cursor-pointer hover:bg-[#efefed]/65 select-none border-r border-[#e9e9e7] w-1/3"
              >
                <div className="flex items-center">
                  <span className="text-[10px] mr-1">Aa</span>
                  <span>Title</span>
                  <SortIcon field="title" />
                </div>
              </th>

              <th
                onClick={() => handleSort('suite')}
                className="px-4 py-2.5 font-semibold cursor-pointer hover:bg-[#efefed]/65 select-none border-r border-[#e9e9e7]"
              >
                <div className="flex items-center">
                  <span className="text-[10px] mr-1">📂</span>
                  <span>Suite</span>
                  <SortIcon field="suite" />
                </div>
              </th>

              <th
                onClick={() => handleSort('priority')}
                className="px-4 py-2.5 w-28 font-semibold cursor-pointer hover:bg-[#efefed]/65 select-none text-center border-r border-[#e9e9e7]"
              >
                <div className="flex items-center justify-center">
                  <span className="text-[10px] mr-1">🏷️</span>
                  <span>Priority</span>
                  <SortIcon field="priority" />
                </div>
              </th>

              <th
                onClick={() => handleSort('type')}
                className="px-4 py-2.5 w-28 font-semibold cursor-pointer hover:bg-[#efefed]/65 select-none text-center border-r border-[#e9e9e7]"
              >
                <div className="flex items-center justify-center">
                  <span className="text-[10px] mr-1">⚙️</span>
                  <span>Type</span>
                  <SortIcon field="type" />
                </div>
              </th>

              <th
                onClick={() => handleSort('status')}
                className="px-4 py-2.5 w-24 font-semibold cursor-pointer hover:bg-[#efefed]/65 select-none text-center border-r border-[#e9e9e7]"
              >
                <div className="flex items-center justify-center">
                  <span className="text-[10px] mr-1">🔍</span>
                  <span>Status</span>
                  <SortIcon field="status" />
                </div>
              </th>

              <th
                onClick={() => handleSort('automation')}
                className="px-4 py-2.5 w-28 font-semibold cursor-pointer hover:bg-[#efefed]/65 select-none text-center border-r border-[#e9e9e7]"
              >
                <div className="flex items-center justify-center">
                  <span className="text-[10px] mr-1">🤖</span>
                  <span>Automation</span>
                  <SortIcon field="automation" />
                </div>
              </th>

              <th className="px-4 py-2.5 w-16 text-center">Aksi</th>
            </tr>
          </thead>
          
          <tbody className="divide-y divide-[#e9e9e7] font-medium">
            {testCases.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-6 py-10 text-center text-[#7c7b77] font-semibold">
                  Tidak ada testcase yang ditemukan.
                </td>
              </tr>
            ) : (
              testCases.map((tc) => {
                const isSelected = selectedIds.includes(tc.id);
                return (
                  <tr
                    key={tc.id}
                    onClick={() => onRowClick(tc)}
                    className={`hover:bg-[#f7f7f5]/70 transition-colors cursor-pointer ${
                      isSelected ? 'bg-[#f7f7f5]' : ''
                    }`}
                  >
                    {/* Checkbox */}
                    <td
                      className="px-4 py-2 text-center border-r border-[#e9e9e7]/60"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => handleSelectRow(tc.id, e.target.checked)}
                        className="w-3.5 h-3.5 rounded border-[#dfdfde] bg-white text-[#37352f] focus:ring-[#37352f] cursor-pointer"
                      />
                    </td>
                    
                    {/* ID */}
                    <td className="px-4 py-2 font-bold text-[#37352f]/60 uppercase tracking-wide border-r border-[#e9e9e7]/60">
                      {tc.id}
                    </td>
                    
                    {/* Title */}
                    <td className="px-4 py-2 font-semibold text-[#37352f] border-r border-[#e9e9e7]/60">
                      <div className="line-clamp-1" title={tc.title}>
                        {tc.title}
                      </div>
                    </td>

                    {/* Suite */}
                    <td className="px-4 py-2 text-[#7c7b77] truncate max-w-[130px] border-r border-[#e9e9e7]/60">
                      {tc.suite || '-'}
                    </td>

                    {/* Priority */}
                    <td className="px-4 py-2 text-center border-r border-[#e9e9e7]/60">
                      <span className={`inline-block px-2 py-0.5 text-[9px] font-bold uppercase rounded border ${getPriorityBadge(tc.priority)}`}>
                        {tc.priority}
                      </span>
                    </td>

                    {/* Type */}
                    <td className="px-4 py-2 text-center text-[#7c7b77] capitalize border-r border-[#e9e9e7]/60">
                      {tc.type || '-'}
                    </td>

                    {/* Status */}
                    <td className="px-4 py-2 text-center border-r border-[#e9e9e7]/60">
                      <span className={`inline-block px-2 py-0.5 text-[9px] font-bold uppercase rounded border ${getStatusBadge(tc.status)}`}>
                        {tc.status}
                      </span>
                    </td>

                    {/* Automation */}
                    <td className="px-4 py-2 text-center text-[#37352f] capitalize border-r border-[#e9e9e7]/60">
                      {tc.automation === 'automated' ? (
                        <span className="text-indigo-750 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100 text-[9px] font-bold">
                          Automated
                        </span>
                      ) : (
                        <span className="text-[#7c7b77] bg-[#f7f7f5] px-2 py-0.5 rounded border border-[#e9e9e7] text-[9px] font-semibold">
                          Manual
                        </span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-2 text-center" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => onRowClick(tc)}
                        className="p-1 text-[#7c7b77] hover:text-[#37352f] hover:bg-[#efefed] rounded transition-colors"
                        title="Lihat Detail"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-5 py-3 border-t border-[#e9e9e7] bg-[#f7f7f5]/30 flex-shrink-0 text-[11px] font-semibold text-[#7c7b77]">
          <div>
            Menampilkan <span className="text-[#37352f]">{(filters.page - 1) * filters.pageSize + 1}</span> -{' '}
            <span className="text-[#37352f]">
              {Math.min(filters.page * filters.pageSize, totalCount)}
            </span>{' '}
            dari <span className="text-[#37352f]">{totalCount}</span> test case
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => handlePageChange(filters.page - 1)}
              disabled={filters.page === 1}
              className="p-1 rounded bg-white hover:bg-[#f7f7f5] text-[#7c7b77] hover:text-[#37352f] border border-[#dfdfde] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              aria-label="Previous Page"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1;
                const shouldShow =
                  totalPages <= 5 ||
                  pageNum === 1 ||
                  pageNum === totalPages ||
                  Math.abs(pageNum - filters.page) <= 1;

                if (!shouldShow) {
                  if (pageNum === 2 || pageNum === totalPages - 1) {
                    return <span key={pageNum} className="px-1 text-slate-400 font-bold">...</span>;
                  }
                  return null;
                }

                return (
                  <button
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    className={`px-2.5 py-1 rounded font-bold transition-all border ${
                      filters.page === pageNum
                        ? 'bg-[#37352f] text-white border-[#37352f] shadow-xs'
                        : 'bg-white hover:bg-[#f7f7f5] text-[#7c7b77] hover:text-[#37352f] border-[#dfdfde]'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => handlePageChange(filters.page + 1)}
              disabled={filters.page === totalPages}
              className="p-1 rounded bg-white hover:bg-[#f7f7f5] text-[#7c7b77] hover:text-[#37352f] border border-[#dfdfde] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              aria-label="Next Page"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
