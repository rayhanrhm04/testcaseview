'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { ImportDropzone } from '@/components/ImportDropzone';
import { saveProject, incrementImportCount } from '@/utils/storage';
import { Project } from '@/types';
import { useToast } from '@/components/Toast';

export default function ImportPage() {
  const router = useRouter();
  const { showToast } = useToast();

  const handleImportSuccess = (project: Project) => {
    try {
      saveProject(project);
      incrementImportCount();
      showToast(`Berhasil mengimpor project: ${project.name} (${project.totalTestCases} test case)`, 'success');
      
      setTimeout(() => {
        router.push(`/projects/${project.id}`);
      }, 950);
    } catch (error) {
      console.error(error);
      showToast('Gagal menyimpan project hasil import ke storage.', 'error');
    }
  };

  const handleImportError = (errorMsg: string) => {
    showToast(errorMsg, 'error');
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto text-[#37352f]">
      {/* Breadcrumb back navigation */}
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7c7b77] hover:text-[#37352f] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Dashboard</span>
        </Link>
      </div>

      {/* Header section with emoji */}
      <div className="space-y-1">
        <div className="text-3xl">📥</div>
        <h2 className="text-xl md:text-2xl font-black text-[#37352f] tracking-tight">Import JSON Test Cases</h2>
        <p className="text-xs md:text-sm text-[#7c7b77] font-semibold">
          Unggah berkas JSON hasil ekspor dari Qase untuk memvisualisasikan data pengujian Anda.
        </p>
      </div>

      {/* Upload Container Card */}
      <div className="bg-white border border-[#e9e9e7] rounded-xl p-6 md:p-8 shadow-xs">
        <ImportDropzone
          onImportSuccess={handleImportSuccess}
          onImportError={handleImportError}
        />
        
        {/* Support specifications blocks */}
        <div className="mt-8 border-t border-[#e9e9e7] pt-6 space-y-4 text-xs text-[#7c7b77] font-semibold">
          <h4 className="font-bold text-[#37352f] uppercase tracking-wide">Format JSON yang didukung:</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#f7f7f5]/80 p-4 rounded-xl border border-[#e9e9e7] space-y-1">
              <span className="block text-[9px] font-black text-indigo-755 uppercase">1. Qase.io Export</span>
              <p className="text-[11px] text-[#7c7b77] font-semibold leading-relaxed">
                Berkas JSON resmi berisi objek data <code className="text-[#37352f] font-mono">cases</code> dan list metadata <code className="text-[#37352f] font-mono">suites</code>.
              </p>
            </div>
            
            <div className="bg-[#f7f7f5]/80 p-4 rounded-xl border border-[#e9e9e7] space-y-1">
              <span className="block text-[9px] font-black text-indigo-755 uppercase">2. Flat List Array</span>
              <p className="text-[11px] text-[#7c7b77] font-semibold leading-relaxed">
                Daftar array berisi objek data testcase secara langsung: <code className="text-[#37352f] font-mono">[{"{title: '...'}"}]</code>.
              </p>
            </div>
            
            <div className="bg-[#f7f7f5]/80 p-4 rounded-xl border border-[#e9e9e7] space-y-1">
              <span className="block text-[9px] font-black text-indigo-755 uppercase">3. Custom Wrappers</span>
              <p className="text-[11px] text-[#7c7b77] font-semibold leading-relaxed">
                Objek JSON dengan properti array seperti <code className="text-[#37352f] font-mono">testcases</code>, <code className="text-[#37352f] font-mono">test_cases</code>, atau <code className="text-[#37352f] font-mono">cases</code>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
