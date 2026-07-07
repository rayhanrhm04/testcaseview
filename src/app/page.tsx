'use client';

import React, { useEffect, useState } from 'react';
import { Folder, Calendar, Database, FileText, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { StatCard } from '@/components/StatCard';
import { EmptyState } from '@/components/EmptyState';
import { ProjectCard } from '@/components/ProjectCard';
import { getProjects, deleteProject, getStats } from '@/utils/storage';
import { Project } from '@/types';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { useToast } from '@/components/Toast';

export default function DashboardPage() {
  const [stats, setStats] = useState<any>({
    totalProjects: 0,
    totalTestCases: 0,
    totalImports: 0,
    latestImportedFile: '-',
    lastImportDate: '-',
  });
  const [recentProjects, setRecentProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = () => {
    setLoading(true);
    try {
      const statsData = getStats();
      setStats(statsData);
      
      const allProjects = getProjects();
      const sorted = [...allProjects].sort(
        (a, b) => new Date(b.importDate).getTime() - new Date(a.importDate).getTime()
      );
      setRecentProjects(sorted.slice(0, 4));
    } catch (error) {
      console.error('Failed to load dashboard data', error);
      showToast('Gagal memuat data statistik.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteConfirm = () => {
    if (deleteId) {
      try {
        deleteProject(deleteId);
        showToast('Project berhasil dihapus', 'success');
        loadDashboardData();
      } catch (err) {
        showToast('Gagal menghapus project', 'error');
      } finally {
        setDeleteId(null);
      }
    }
  };

  return (
    <div className="space-y-8 text-[#37352f]">
      {/* Notion Cover Welcome Banner Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#e9e9e7] pb-8">
        <div className="space-y-2 max-w-xl">
          <div className="text-4xl">📊</div>
          <h2 className="text-xl md:text-2xl font-black text-[#37352f] tracking-tight">Dashboard Utama</h2>
          <p className="text-xs md:text-sm text-[#7c7b77] leading-relaxed font-semibold">
            Selamat datang di workspace pengujian Anda. Uraikan data JSON ekspor Qase.io secara lokal, kelola testcase, saring parameter, dan cetak dokumen PDF secara offline.
          </p>
        </div>
        <div className="flex-shrink-0">
          <img
            src="/welcome.png"
            alt="Notion Welcome illustration"
            className="w-40 h-40 md:w-48 md:h-48 object-contain select-none filter contrast-[1.03]"
          />
        </div>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Folder}
          title="Total Project"
          value={stats.totalProjects}
          subtext="Project tersimpan lokal"
          loading={loading}
        />
        <StatCard
          icon={FileText}
          title="Total Test Case"
          value={stats.totalTestCases}
          subtext="Testcase ter-import"
          loading={loading}
        />
        <StatCard
          icon={Database}
          title="Total Import"
          value={stats.totalImports}
          subtext="Frekuensi import berkas"
          loading={loading}
        />
        <StatCard
          icon={Calendar}
          title="Import Terakhir"
          value={stats.latestImportedFile.length > 15 ? stats.latestImportedFile.substring(0, 12) + '...' : stats.latestImportedFile}
          subtext={stats.lastImportDate === '-' ? 'Belum ada import' : stats.lastImportDate}
          loading={loading}
        />
      </div>

      {/* Grid layouts: Project list and Notion Guide */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Recent projects */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-[10px] font-bold text-[#7c7b77] uppercase tracking-widest">Project Terkini</h3>
            {recentProjects.length > 0 && (
              <Link
                href="/projects"
                className="flex items-center gap-1 text-[10px] font-bold text-[#7c7b77] hover:text-[#37352f] transition-colors uppercase tracking-wider"
              >
                <span>Lihat Semua</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2].map((i) => (
                <div key={i} className="h-44 bg-white border border-[#e9e9e7] rounded-xl animate-pulse" />
              ))}
            </div>
          ) : recentProjects.length === 0 ? (
            <EmptyState
              icon={Folder}
              title="Belum Ada Project"
              description="Unggah berkas JSON hasil ekspor dari platform Qase.io untuk mulai melihat test case Anda."
              actionLabel="Import JSON Sekarang"
              actionHref="/import"
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recentProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onDelete={(id) => setDeleteId(id)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Notion-style Callout Guide */}
        <div className="space-y-4">
          <h3 className="text-[10px] font-bold text-[#7c7b77] uppercase tracking-widest">Panduan Workspace</h3>
          <div className="bg-[#f7f7f5] border border-[#e9e9e7] rounded-xl p-5 space-y-4 shadow-xs">
            <div className="flex gap-3">
              <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded bg-white text-[#37352f] text-xs font-black border border-[#e9e9e7] shadow-xs">
                1
              </span>
              <div>
                <h4 className="text-[11px] font-bold text-[#37352f] uppercase tracking-wider">Ekspor JSON Qase</h4>
                <p className="mt-1 text-[11px] text-[#7c7b77] leading-relaxed font-semibold">
                  Buka project di Qase.io, pergi ke menu ekspor dan unduh berkas dalam format JSON.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded bg-white text-[#37352f] text-xs font-black border border-[#e9e9e7] shadow-xs">
                2
              </span>
              <div>
                <h4 className="text-[11px] font-bold text-[#37352f] uppercase tracking-wider">Import Berkas</h4>
                <p className="mt-1 text-[11px] text-[#7c7b77] leading-relaxed font-semibold">
                  Buka tab <Link href="/import" className="text-indigo-650 hover:underline">Import JSON</Link> di sidebar, seret & taruh file hasil ekspor ke dalam kotak dropzone.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded bg-white text-[#37352f] text-xs font-black border border-[#e9e9e7] shadow-xs">
                3
              </span>
              <div>
                <h4 className="text-[11px] font-bold text-[#37352f] uppercase tracking-wider">Buka & Ekspor PDF</h4>
                <p className="mt-1 text-[11px] text-[#7c7b77] leading-relaxed font-semibold">
                  Gunakan menu pencarian dan filter di halaman project detail, lalu ekspor PDF sesuai pilihan Anda.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Delete confirmation modal */}
      <ConfirmDialog
        isOpen={deleteId !== null}
        title="Hapus Project Permanen?"
        message="Seluruh berkas spesifikasi testcase dalam project ini akan dihapus secara permanen dari browser ini."
        confirmLabel="Ya, Hapus Project"
        cancelLabel="Batal"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
