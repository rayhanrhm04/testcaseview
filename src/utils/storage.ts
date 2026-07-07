import { Project } from '@/types';

const STORAGE_KEY = 'testcase_viewer_projects';
const IMPORT_COUNT_KEY = 'testcase_viewer_import_count';

export const isBrowser = () => typeof window !== 'undefined';

export const getProjects = (): Project[] => {
  if (!isBrowser()) return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading from localStorage', error);
    return [];
  }
};

export const saveProject = (project: Project): void => {
  if (!isBrowser()) return;
  try {
    const projects = getProjects();
    const index = projects.findIndex((p) => p.id === project.id);
    if (index > -1) {
      projects[index] = project;
    } else {
      projects.push(project);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch (error) {
    console.error('Error writing to localStorage', error);
  }
};

export const getProjectById = (id: string): Project | undefined => {
  const projects = getProjects();
  return projects.find((p) => p.id === id);
};

export const deleteProject = (id: string): void => {
  if (!isBrowser()) return;
  try {
    const projects = getProjects();
    const filtered = projects.filter((p) => p.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting from localStorage', error);
  }
};

export const updateProject = (project: Project): void => {
  saveProject(project);
};

export const incrementImportCount = (): void => {
  if (!isBrowser()) return;
  try {
    const current = localStorage.getItem(IMPORT_COUNT_KEY);
    const nextVal = current ? parseInt(current, 10) + 1 : 1;
    localStorage.setItem(IMPORT_COUNT_KEY, nextVal.toString());
  } catch (error) {
    console.error('Error updating import count', error);
  }
};

export const getStats = () => {
  const projects = getProjects();
  const totalProjects = projects.length;
  const totalTestCases = projects.reduce((acc, p) => acc + p.totalTestCases, 0);
  
  let latestImportedFile = '-';
  let lastImportDate = '-';
  
  if (projects.length > 0) {
    const sorted = [...projects].sort((a, b) => new Date(b.importDate).getTime() - new Date(a.importDate).getTime());
    latestImportedFile = sorted[0].name;
    lastImportDate = new Date(sorted[0].importDate).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  let totalImports = totalProjects;
  if (isBrowser()) {
    const importsStr = localStorage.getItem(IMPORT_COUNT_KEY);
    if (importsStr) {
      totalImports = parseInt(importsStr, 10);
    } else {
      localStorage.setItem(IMPORT_COUNT_KEY, totalProjects.toString());
    }
  }

  return {
    totalProjects,
    totalTestCases,
    totalImports,
    latestImportedFile,
    lastImportDate,
  };
};
