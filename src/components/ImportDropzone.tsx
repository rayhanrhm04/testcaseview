'use client';

import React, { useState, useRef } from 'react';
import { UploadCloud, Check } from 'lucide-react';
import { parseJsonToProject } from '@/utils/parser';
import { Project } from '@/types';

interface ImportDropzoneProps {
  onImportSuccess: (project: Project) => void;
  onImportError: (errorMsg: string) => void;
}

export const ImportDropzone: React.FC<ImportDropzoneProps> = ({
  onImportSuccess,
  onImportError,
}) => {
  const [isDragActive, setIsDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const processFile = async (selectedFile: File) => {
    if (!selectedFile.name.endsWith('.json') && selectedFile.type !== 'application/json') {
      onImportError('File harus berformat JSON (.json)');
      return;
    }

    setFile(selectedFile);
    setIsLoading(true);

    try {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        try {
          const project = parseJsonToProject(text, selectedFile.name);
          onImportSuccess(project);
        } catch (err: any) {
          onImportError(err.message || 'Gagal memproses berkas JSON.');
          setFile(null);
        } finally {
          setIsLoading(false);
        }
      };
      reader.readAsText(selectedFile);
    } catch (err) {
      onImportError('Gagal membaca berkas. Silakan coba berkas lain.');
      setFile(null);
      setIsLoading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const onButtonClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <div
        className={`flex flex-col items-center justify-center p-8 border border-dashed rounded-xl transition-all cursor-pointer select-none ${
          isDragActive
            ? 'border-[#37352f] bg-[#efefed]'
            : file
            ? 'border-emerald-400 bg-emerald-50/20'
            : 'border-[#dfdfde] bg-[#f7f7f5]/60 hover:bg-[#efefed]/50 hover:border-[#7c7b77]'
        }`}
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={onButtonClick}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          className="hidden"
          onChange={handleFileChange}
          disabled={isLoading}
        />

        {isLoading ? (
          <div className="flex flex-col items-center py-4">
            <div className="w-8 h-8 border-2 border-[#37352f] border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-xs font-semibold text-[#7c7b77]">Memproses berkas JSON...</p>
          </div>
        ) : file ? (
          <div className="flex flex-col items-center text-center py-2 animate-in fade-in scale-95">
            <div className="p-3.5 rounded-full bg-emerald-50 text-emerald-600 mb-3 border border-emerald-100 shadow-xs">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="text-xs font-bold text-[#37352f] truncate max-w-xs">{file.name}</h4>
            <p className="mt-1 text-[10px] text-[#7c7b77] font-semibold">
              {(file.size / 1024).toFixed(1)} KB
            </p>
            <p className="mt-3 text-[9px] font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 uppercase tracking-widest">
              Import Berhasil
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center text-center">
            <div className="p-3 rounded bg-white text-[#7c7b77] mb-3.5 border border-[#e9e9e7] shadow-xs">
              <UploadCloud className="w-6 h-6 text-indigo-500" />
            </div>
            <h3 className="text-xs font-bold text-[#37352f]">Upload Berkas JSON</h3>
            <p className="mt-1.5 text-[11px] text-[#7c7b77] max-w-xs leading-relaxed font-semibold">
              Seret & taruh file ekspor <code className="px-1 py-0.5 rounded bg-white border border-[#e9e9e7] text-[#37352f] font-mono text-[10px]">.json</code> dari Qase atau klik untuk memilih.
            </p>
            <button
              type="button"
              onClick={onButtonClick}
              className="mt-5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#37352f] bg-white border border-[#dfdfde] hover:bg-[#f7f7f5] transition-all rounded shadow-xs"
            >
              Pilih Berkas
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
