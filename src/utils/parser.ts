import { Project, TestCase, TestStep, ImportSource } from '@/types';

// Helper types for parsing nested structures
interface ExtractedCase {
  caseData: any;
  suitePath: string;
}

// Check if an array represents a list of suites containing testcases
const isSuiteList = (arr: any[]): boolean => {
  return arr.some(
    (item) =>
      item &&
      typeof item === 'object' &&
      (Array.isArray(item.cases) || Array.isArray(item.suites))
  );
};

// Recursively traverse Qase suites to extract nested cases
const extractCasesAndSuites = (
  items: any[],
  parentPath = '',
  extractedCases: ExtractedCase[] = [],
  allSuites: any[] = []
) => {
  items.forEach((item) => {
    const isSuite =
      item &&
      typeof item === 'object' &&
      (Array.isArray(item.cases) || Array.isArray(item.suites) || item.title);

    if (isSuite) {
      const currentPath = parentPath
        ? `${parentPath} / ${item.title}`
        : item.title;

      allSuites.push({
        id: item.id,
        title: item.title,
        parent_id: item.parent_id || item.parentId || null,
        path: currentPath,
      });

      if (Array.isArray(item.cases)) {
        item.cases.forEach((c: any) => {
          extractedCases.push({
            caseData: c,
            suitePath: currentPath,
          });
        });
      }

      if (Array.isArray(item.suites)) {
        extractCasesAndSuites(item.suites, currentPath, extractedCases, allSuites);
      }
    }
  });
};

// Numeric and object mapping constants for Qase.io and general values
const mapPriority = (p: any): string => {
  if (p && typeof p === 'object') {
    return String(p.title || p.name || p.value || 'medium').toLowerCase();
  }
  if (typeof p === 'number') {
    const map: Record<number, string> = { 1: 'high', 2: 'medium', 3: 'low' };
    return map[p] || `priority-${p}`;
  }
  return String(p || 'medium').toLowerCase();
};

const mapSeverity = (s: any): string => {
  if (s && typeof s === 'object') {
    return String(s.title || s.name || s.value || 'normal').toLowerCase();
  }
  if (typeof s === 'number') {
    const map: Record<number, string> = { 
      1: 'trivial', 
      2: 'minor', 
      3: 'normal', 
      4: 'major', 
      5: 'critical', 
      6: 'blocker' 
    };
    return map[s] || `severity-${s}`;
  }
  return String(s || 'normal').toLowerCase();
};

const mapType = (t: any): string => {
  if (t && typeof t === 'object') {
    return String(t.title || t.name || t.value || 'other').toLowerCase();
  }
  if (typeof t === 'number') {
    const map: Record<number, string> = {
      1: 'other', 
      2: 'functional', 
      3: 'smoke', 
      4: 'regression', 
      5: 'security',
      6: 'usability', 
      7: 'performance', 
      8: 'acceptance', 
      9: 'compatibility',
      10: 'integration', 
      11: 'exploratory'
    };
    return map[t] || `type-${t}`;
  }
  return String(t || 'functional').toLowerCase();
};

const mapStatus = (st: any): string => {
  if (st && typeof st === 'object') {
    return String(st.title || st.name || st.value || 'actual').toLowerCase();
  }
  if (typeof st === 'number') {
    const map: Record<number, string> = { 0: 'actual', 1: 'draft', 2: 'deprecated' };
    return map[st] || `status-${st}`;
  }
  return String(st || 'actual').toLowerCase();
};

const mapAutomation = (a: any): string => {
  if (a && typeof a === 'object') {
    return String(a.title || a.name || a.value || 'is-not-automated').toLowerCase();
  }
  if (typeof a === 'number') {
    const map: Record<number, string> = { 0: 'is-not-automated', 1: 'automated', 2: 'to-be-automated' };
    return map[a] || `automation-${a}`;
  }
  const str = String(a || 'is-not-automated').toLowerCase();
  if (str === 'manual') return 'is-not-automated';
  return str;
};

// Reconstruct nested suites like "Parent / Child / Subchild"
const getSuitePath = (suiteId: any, suites: any[]): string => {
  if (suiteId === null || suiteId === undefined) return '';
  const suite = suites.find((s) => String(s.id) === String(suiteId));
  if (!suite) return '';
  const parentId = suite.parent_id || suite.parentId;
  const parentPath = getSuitePath(parentId, suites);
  return parentPath ? `${parentPath} / ${suite.title}` : suite.title;
};

export const parseJsonToProject = (jsonString: string, fileName: string): Project => {
  let parsed: any;
  try {
    parsed = JSON.parse(jsonString);
  } catch (error) {
    throw new Error('File tidak valid. Pastikan file berformat JSON yang benar.');
  }

  let name = fileName.replace(/\.[^/.]+$/, ""); // strip extension
  let code = '';
  let rawCases: any[] = [];
  let rawSuites: any[] = [];
  let source: ImportSource = 'custom';

  // Detect structure
  if (Array.isArray(parsed)) {
    if (isSuiteList(parsed)) {
      // 1. Array of suites containing testcases
      const extracted: ExtractedCase[] = [];
      const suitesList: any[] = [];
      extractCasesAndSuites(parsed, '', extracted, suitesList);
      rawCases = extracted.map((item) => ({
        ...item.caseData,
        suite: item.suitePath,
      }));
      rawSuites = suitesList;
      source = 'qase';
    } else {
      // 2. Flat list of cases
      rawCases = parsed;
      source = 'custom';
    }
  } else if (typeof parsed === 'object' && parsed !== null) {
    if (parsed.cases && Array.isArray(parsed.cases)) {
      // 3. Qase project export (flat cases array + suites metadata array)
      rawCases = parsed.cases;
      if (parsed.title) name = parsed.title;
      if (parsed.code) code = parsed.code;
      if (parsed.suites && Array.isArray(parsed.suites)) {
        rawSuites = parsed.suites;
      }
      source = 'qase';
    } else if (parsed.suites && Array.isArray(parsed.suites)) {
      // 4. Object containing suites list with nested cases
      const extracted: ExtractedCase[] = [];
      const suitesList: any[] = [];
      extractCasesAndSuites(parsed.suites, '', extracted, suitesList);
      rawCases = extracted.map((item) => ({
        ...item.caseData,
        suite: item.suitePath,
      }));
      rawSuites = suitesList;
      if (parsed.title) name = parsed.title;
      if (parsed.code) code = parsed.code;
      source = 'qase';
    } else if (parsed.testcases && Array.isArray(parsed.testcases)) {
      rawCases = parsed.testcases;
      if (parsed.projectName) name = parsed.projectName;
    } else if (parsed.test_cases && Array.isArray(parsed.test_cases)) {
      rawCases = parsed.test_cases;
      if (parsed.project_name) name = parsed.project_name;
    } else {
      // Look for any array inside the object
      const arrayKey = Object.keys(parsed).find((key) => Array.isArray(parsed[key]));
      if (arrayKey) {
        rawCases = parsed[arrayKey];
      } else {
        if (parsed.title || parsed.id) {
          rawCases = [parsed];
        } else {
          throw new Error('Struktur JSON tidak dikenali. Pastikan file berisi daftar test case.');
        }
      }
    }
  } else {
    throw new Error('Format JSON tidak didukung. Harus berupa objek atau array.');
  }

  if (rawCases.length === 0) {
    throw new Error('Tidak ditemukan test case di dalam file JSON ini.');
  }

  // Map to unified TestCase interface
  const testCases: TestCase[] = rawCases.map((tc: any, index: number) => {
    const rawId = tc.id !== undefined && tc.id !== null ? String(tc.id) : `TC-${index + 1}`;
    
    let suiteName = '';
    let sectionName = '';
    
    if (tc.suite) {
      suiteName = tc.suite;
    } else if (tc.suite_id || tc.suiteId) {
      suiteName = getSuitePath(tc.suite_id || tc.suiteId, rawSuites);
    } else if (tc.suite && typeof tc.suite === 'object') {
      suiteName = tc.suite.title || tc.suite.name || '';
    }

    if (typeof tc.section === 'string') {
      sectionName = tc.section;
    } else if (tc.section && typeof tc.section === 'object') {
      sectionName = tc.section.title || tc.section.name || '';
    }

    // Resolve steps
    const rawSteps = tc.steps || tc.test_steps || tc.testSteps || [];
    const steps: TestStep[] = Array.isArray(rawSteps)
      ? rawSteps.map((step: any, stepIndex: number) => {
          const action = step.action || step.description || step.step || '';
          const expectedResult = step.expected_result || step.expectedResult || step.expected || '';
          const stepNumber = step.position || step.step_number || step.stepNumber || (stepIndex + 1);
          const stepTestData = step.data || step.test_data || step.testData || '';
          return { 
            stepNumber, 
            action, 
            expectedResult,
            testData: typeof stepTestData === 'object' ? JSON.stringify(stepTestData) : String(stepTestData || ''),
          };
        })
      : [];

    const expectedResult = tc.expected_result || tc.expectedResult || tc.expected || '';

    let tags: string[] = [];
    if (Array.isArray(tc.tags)) {
      tags = tc.tags.map((t: any) => typeof t === 'object' ? (t.name || String(t)) : String(t));
    } else if (typeof tc.tags === 'string') {
      tags = tc.tags.split(',').map((t: string) => t.trim()).filter(Boolean);
    }

    // Capture custom/raw property names before applying mapping
    const rawPriority = tc.priority_name || tc.priorityName || tc.priority;
    const rawSeverity = tc.severity_name || tc.severityName || tc.severity;
    const rawType = tc.type_name || tc.typeName || tc.type_title || tc.typeTitle || tc.type;
    const rawStatus = tc.status_name || tc.statusName || tc.status_title || tc.statusTitle || tc.status;
    const rawAutomation = tc.automation_name || tc.automationName || tc.automation_title || tc.automationTitle || tc.automation;
    const testData = tc.data || tc.test_data || tc.testData || tc.test_cases_data || '';

    return {
      id: rawId,
      title: tc.title || `Test Case ${rawId}`,
      description: tc.description || tc.summary || '',
      precondition: tc.preconditions || tc.precondition || '',
      suite: suiteName,
      section: sectionName,
      priority: mapPriority(rawPriority),
      severity: mapSeverity(rawSeverity),
      type: mapType(rawType),
      status: mapStatus(rawStatus),
      automation: mapAutomation(rawAutomation),
      steps,
      expectedResult,
      testData: typeof testData === 'object' ? JSON.stringify(testData, null, 2) : String(testData),
      tags,
      createdBy: tc.created_by || tc.createdBy || tc.author || 'Anonymous',
      updatedAt: tc.updated_at || tc.updatedAt || tc.created_at || tc.createdAt || new Date().toISOString(),
    };
  });

  return {
    id: `proj_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`,
    name,
    code: code || undefined,
    source,
    totalTestCases: testCases.length,
    importDate: new Date().toISOString(),
    testCases,
  };
};
