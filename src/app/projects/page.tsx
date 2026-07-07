'use client';

import React, { useEffect, useState } from 'react';
import { Folder, Plus } from 'lucide-react';
import Link from 'next/link';
import { ProjectCard } from '@/components/ProjectCard';
import { EmptyState } from '@/components/EmptyState';
import { getProjects, deleteProject } from '@/utils/storage';
import { Project } from '@/types';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { useToast } from '@/components/Toast';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = () => {
    setLoading(true);
    try {
      const allProjects = getProjects();
      const sorted = [...allProjects].sort(
        (a, b) => new Date(b.importDate).getTime() - new Date(a.importDate).getTime()
      );
      setProjects(sorted);
    } catch (error) {
      showToast('Gagal memuat daftar project.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteConfirm = () => {
    if (deleteId) {
      try {
        deleteProject(deleteId);
        showToast('Project berhasil dihapus', 'success');
        loadProjects();
      } catch (err) {
        showToast('Gagal menghapus project', 'error');
      } finally {
        setDeleteId(null);
      }
    }
  };

  return (
    <div className="space-y-6 text-[#37352f]">
      {/* Header section with page icon and import button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#e9e9e7] pb-6">
        <div className="space-y-1">
          <div className="text-3xl">📂</div>
          <h2 className="text-xl md:text-2xl font-black text-[#37352f] tracking-tight">Koleksi Project</h2>
          <p className="text-xs md:text-sm text-[#7c7b77] font-semibold">
            Daftar seluruh project test case hasil import yang tersimpan di local storage browser Anda.
          </p>
        </div>

        {projects.length > 0 && (
          <Link
            href="/import"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-[10px] font-bold uppercase tracking-wider rounded bg-[#37352f] hover:bg-[#37352f]/90 active:bg-[#37352f] text-white transition-all shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Import JSON</span>
          </Link>
        )}
      </div>

      {/* Projects Grid listing */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-52 bg-white border border-[#e9e9e7] rounded-xl animate-pulse" />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <EmptyState
          icon={Folder}
          title="Tidak Ada Project"
          description="Belum ada project yang terdaftar. Impor file JSON hasil ekspor dari Qase untuk mulai mengelola testcase."
          actionLabel="Impor Berkas JSON"
          actionHref="/import"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onDelete={(id) => setDeleteId(id)}
            />
          ))}
        </div>
      )}

      {/* Confirm deletion dialog */}
      <ConfirmDialog
        isOpen={deleteId !== null}
        title="Hapus Project Permanen?"
        message="Seluruh berkas spesifikasi testcase dalam project ini akan dihapus secara permanen dari browser Anda. Tindakan ini tidak dapat dibatalkan."
        confirmLabel="Ya, Hapus Project"
        cancelLabel="Batal"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
