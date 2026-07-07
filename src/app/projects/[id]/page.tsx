'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Calendar, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { getProjectById, deleteProject, saveProject } from '@/utils/storage';
import { exportTestCasesToPdf } from '@/utils/pdfExporter';
import { Project, TestCase, FilterState } from '@/types';
import { TestcaseTable } from '@/components/TestcaseTable';
import { FilterBar } from '@/components/FilterBar';
import { TestcaseDetailDrawer } from '@/components/TestcaseDetailDrawer';
import { ExportPdfButton } from '@/components/ExportPdfButton';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { useToast } from '@/components/Toast';

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { showToast } = useToast();
  
  const projectId = params.id as string;
  
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeTestCase, setActiveTestCase] = useState<TestCase | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);
  const [editedName, setEditedName] = useState('');

  const [filters, setFilters] = useState<FilterState>({
    search: '',
    priority: '',
    type: '',
    status: '',
    automation: '',
    sortBy: 'id',
    sortOrder: 'asc',
    page: 1,
    pageSize: 10,
  });

  useEffect(() => {
    if (projectId) {
      loadProject();
    }
  }, [projectId]);

  const loadProject = () => {
    setLoading(true);
    try {
      const proj = getProjectById(projectId);
      if (proj) {
        setProject(proj);
        setEditedName(proj.name);
      } else {
        showToast('Project tidak ditemukan.', 'error');
        router.push('/projects');
      }
    } catch (error) {
      showToast('Gagal memuat detail project.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveName = () => {
    if (!editedName.trim()) {
      showToast('Nama project tidak boleh kosong', 'warning');
      return;
    }
    if (!project) return;
    try {
      const updatedProject = {
        ...project,
        name: editedName.trim()
      };
      saveProject(updatedProject);
      setProject(updatedProject);
      setIsEditingName(false);
      showToast('Nama project berhasil diperbarui', 'success');
    } catch (err) {
      showToast('Gagal memperbarui nama project', 'error');
    }
  };

  // Derive unique filter options based on imported testcases
  const filterOptions = useMemo(() => {
    if (!project) return { priorities: [], types: [], statuses: [], automations: [] };
    
    const priorities = new Set<string>();
    const types = new Set<string>();
    const statuses = new Set<string>();
    const automations = new Set<string>();

    project.testCases.forEach((tc) => {
      if (tc.priority) priorities.add(tc.priority);
      if (tc.type) types.add(tc.type);
      if (tc.status) statuses.add(tc.status);
      if (tc.automation) automations.add(tc.automation);
    });

    return {
      priorities: Array.from(priorities).filter(Boolean),
      types: Array.from(types).filter(Boolean),
      statuses: Array.from(statuses).filter(Boolean),
      automations: Array.from(automations).filter(Boolean),
    };
  }, [project]);

  // Compute filtered & sorted cases
  const filteredAndSortedCases = useMemo(() => {
    if (!project) return [];

    let cases = [...project.testCases];

    // Search query filter
    if (filters.search) {
      const q = filters.search.toLowerCase();
      cases = cases.filter(
        (tc) =>
          tc.id.toLowerCase().includes(q) ||
          tc.title.toLowerCase().includes(q) ||
          tc.description.toLowerCase().includes(q) ||
          tc.precondition.toLowerCase().includes(q) ||
          tc.suite.toLowerCase().includes(q)
      );
    }

    // Facet Dropdown Filters
    if (filters.priority) {
      cases = cases.filter((tc) => tc.priority.toLowerCase() === filters.priority.toLowerCase());
    }
    if (filters.type) {
      cases = cases.filter((tc) => tc.type.toLowerCase() === filters.type.toLowerCase());
    }
    if (filters.status) {
      cases = cases.filter((tc) => tc.status.toLowerCase() === filters.status.toLowerCase());
    }
    if (filters.automation) {
      cases = cases.filter((tc) => tc.automation.toLowerCase() === filters.automation.toLowerCase());
    }

    // Sort order
    if (filters.sortBy) {
      const field = filters.sortBy;
      const order = filters.sortOrder;

      cases.sort((a, b) => {
        let valA = a[field];
        let valB = b[field];

        if (valA === undefined || valA === null) valA = '';
        if (valB === undefined || valB === null) valB = '';

        // Natural sort for IDs containing integers (e.g. TC-12 vs TC-2)
        if (field === 'id') {
          const numA = parseInt(String(valA).replace(/\D/g, ''), 10);
          const numB = parseInt(String(valB).replace(/\D/g, ''), 10);
          if (!isNaN(numA) && !isNaN(numB)) {
            return order === 'asc' ? numA - numB : numB - numA;
          }
        }

        if (typeof valA === 'string' && typeof valB === 'string') {
          return order === 'asc'
            ? valA.localeCompare(valB)
            : valB.localeCompare(valA);
        }

        if (valA < valB) return order === 'asc' ? -1 : 1;
        if (valA > valB) return order === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return cases;
  }, [project, filters]);

  // Extract visible paginated block
  const paginatedCases = useMemo(() => {
    const startIndex = (filters.page - 1) * filters.pageSize;
    return filteredAndSortedCases.slice(startIndex, startIndex + filters.pageSize);
  }, [filteredAndSortedCases, filters.page, filters.pageSize]);

  const handleExportPdf = (exportType: 'all' | 'filtered' | 'selected') => {
    if (!project) return;
    
    let casesToExport: TestCase[] = [];
    if (exportType === 'all') {
      casesToExport = project.testCases;
    } else if (exportType === 'filtered') {
      casesToExport = filteredAndSortedCases;
    } else if (exportType === 'selected') {
      casesToExport = project.testCases.filter((tc) => selectedIds.includes(tc.id));
    }

    if (casesToExport.length === 0) {
      showToast('Tidak ada testcase yang dapat di-export.', 'warning');
      return;
    }

    showToast(`Membuat file PDF dari ${casesToExport.length} testcase...`, 'info');
    try {
      exportTestCasesToPdf(project, casesToExport);
      showToast('Berhasil mengunduh dokumen PDF.', 'success');
    } catch (error) {
      console.error(error);
      showToast('Gagal mengekspor PDF.', 'error');
    }
  };

  const handleDeleteProject = () => {
    try {
      deleteProject(projectId);
      showToast('Project berhasil dihapus', 'success');
      router.push('/projects');
    } catch (err) {
      showToast('Gagal menghapus project', 'error');
    } finally {
      setDeleteConfirmOpen(false);
    }
  };

  const handleRowClick = (tc: TestCase) => {
    setActiveTestCase(tc);
    setDrawerOpen(true);
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-6 w-20 bg-zinc-100 rounded" />
        <div className="h-10 w-64 bg-zinc-100 rounded mt-2" />
        <div className="h-44 bg-zinc-100 rounded mt-6" />
        <div className="h-96 bg-zinc-100 rounded mt-6" />
      </div>
    );
  }

  if (!project) return null;

  const formattedDate = new Date(project.importDate).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="space-y-6 text-[#37352f]">
      {/* Navigation header row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#e9e9e7] pb-6">
        <div className="flex items-center gap-3.5 min-w-0">
          <Link
            href="/projects"
            className="p-2 rounded bg-white border border-[#dfdfde] text-[#7c7b77] hover:text-[#37352f] hover:bg-[#f7f7f5] transition-all shadow-xs flex-shrink-0"
            title="Kembali ke Koleksi"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <div className="text-xl">📋</div>
              <span className="text-[9px] font-black tracking-wider text-[#7c7b77] bg-[#f7f7f5] px-2 py-0.5 rounded border border-[#e9e9e7] uppercase">
                Project Detail
              </span>
              <span className="text-xs text-[#7c7b77] font-semibold flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>Imported {formattedDate}</span>
              </span>
            </div>
            {isEditingName ? (
              <div className="flex items-center gap-2 mt-1">
                <input
                  type="text"
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSaveName();
                    if (e.key === 'Escape') {
                      setEditedName(project.name);
                      setIsEditingName(false);
                    }
                  }}
                  className="bg-white border border-[#dfdfde] text-sm px-2 py-0.5 rounded focus:border-[#37352f] outline-none font-bold text-[#37352f] max-w-[200px]"
                  autoFocus
                />
                <button
                  onClick={handleSaveName}
                  className="px-2 py-1 text-[9px] font-bold bg-[#37352f] hover:bg-[#37352f]/90 text-white rounded shadow-xs"
                >
                  Simpan
                </button>
                <button
                  onClick={() => {
                    setEditedName(project.name);
                    setIsEditingName(false);
                  }}
                  className="px-2 py-1 text-[9px] font-bold bg-white border border-[#dfdfde] hover:bg-[#f7f7f5] text-[#7c7b77] rounded"
                >
                  Batal
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 mt-0.5 group">
                <h2 
                  className="text-lg md:text-xl font-extrabold text-[#37352f] tracking-tight truncate cursor-pointer hover:bg-[#efefed] px-1 rounded transition-colors"
                  title="Klik untuk mengubah nama project"
                  onClick={() => setIsEditingName(true)}
                >
                  {project.name}
                </h2>
                <button
                  onClick={() => setIsEditingName(true)}
                  className="p-1 text-[#7c7b77] hover:text-[#37352f] rounded hover:bg-[#f7f7f5] opacity-0 group-hover:opacity-100 transition-all"
                  title="Ubah nama project"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4z" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Action Button Row */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Delete Button */}
          <button
            onClick={() => setDeleteConfirmOpen(true)}
            className="p-2 text-[#7c7b77] hover:text-rose-600 hover:bg-rose-50 rounded border border-[#dfdfde] hover:border-rose-100 bg-white transition-all shadow-xs"
            title="Hapus Project"
          >
            <Trash2 className="w-4.5 h-4.5" />
          </button>

          {/* Export PDF Split Dropdown */}
          <ExportPdfButton
            onExport={handleExportPdf}
            selectedCount={selectedIds.length}
            totalFiltered={filteredAndSortedCases.length}
            totalAll={project.testCases.length}
          />
        </div>
      </div>

      {/* Filter and Search controls */}
      <FilterBar
        filters={filters}
        onFilterChange={setFilters}
        priorityOptions={filterOptions.priorities}
        typeOptions={filterOptions.types}
        statusOptions={filterOptions.statuses}
        automationOptions={filterOptions.automations}
      />

      {/* Test Cases display table */}
      <TestcaseTable
        testCases={paginatedCases}
        selectedIds={selectedIds}
        onSelectChange={setSelectedIds}
        filters={filters}
        onFilterChange={setFilters}
        totalCount={filteredAndSortedCases.length}
        onRowClick={handleRowClick}
      />

      {/* Slide-out detail drawer panel */}
      <TestcaseDetailDrawer
        testCase={activeTestCase}
        isOpen={drawerOpen}
        onClose={() => {
          setDrawerOpen(false);
          setActiveTestCase(null);
        }}
      />

      {/* Delete project confirmation dialog modal */}
      <ConfirmDialog
        isOpen={deleteConfirmOpen}
        title="Hapus Project Permanen?"
        message={`Tindakan ini akan menghapus project "${project.name}" beserta total ${project.totalTestCases} testcase di dalamnya secara permanen dari browser ini.`}
        confirmLabel="Ya, Hapus Project"
        cancelLabel="Batal"
        onConfirm={handleDeleteProject}
        onCancel={() => setDeleteConfirmOpen(false)}
      />
    </div>
  );
}
