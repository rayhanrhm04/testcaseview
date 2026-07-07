export interface TestStep {
  stepNumber: number;
  action: string;
  expectedResult: string;
  testData: string;
}

export interface TestCase {
  id: string; // unique identifier (often maps to external ID or custom generated one)
  title: string;
  description: string;
  precondition: string;
  suite: string;
  section: string;
  priority: string; // e.g., 'low', 'medium', 'high'
  severity: string; // e.g., 'normal', 'blocker', 'critical'
  type: string;     // e.g., 'functional', 'regression'
  status: string;   // e.g., 'actual', 'draft', 'deprecated'
  automation: string; // e.g., 'manual', 'automated'
  steps: TestStep[];
  expectedResult: string;
  testData: string;
  tags: string[];
  createdBy: string;
  updatedAt: string;
}

export type ImportSource = 'qase' | 'custom' | string;

export interface Project {
  id: string; // unique ID (uuid or slugified title + timestamp)
  name: string;
  code?: string;
  source: ImportSource;
  totalTestCases: number;
  importDate: string;
  testCases: TestCase[];
}

export interface FilterState {
  search: string;
  priority: string;
  type: string;
  status: string;
  automation: string;
  sortBy: keyof TestCase | '';
  sortOrder: 'asc' | 'desc';
  page: number;
  pageSize: number;
}
