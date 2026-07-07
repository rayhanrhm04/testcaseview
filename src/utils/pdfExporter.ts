import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Project, TestCase } from '@/types';

export const exportTestCasesToPdf = (project: Project, testCases: TestCase[]) => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  
  // Color Palette (Modern QA Slate Slate/Indigo Theme)
  const primaryColor = [15, 23, 42];    // #0f172a (Slate 900)
  const secondaryColor = [71, 85, 105];  // #475569 (Slate 600)
  const lightBg = [248, 250, 252];       // #f8fafc (Slate 50)
  const accentColor = [79, 70, 229];     // #4f46e5 (Indigo 600)
  
  // --- 1. COVER PAGE ---
  // Header banner background
  doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.rect(0, 0, pageWidth, 85, 'F');
  
  // Cover Title
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(26);
  doc.text('TEST CASE SPECIFICATION', 20, 42);
  
  doc.setFontSize(13);
  doc.setFont('helvetica', 'normal');
  doc.text('Generated via Test Case Viewer (Offline Platform)', 20, 53);
  
  // Project details banner
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text(project.name, 20, 115);
  
  // Accent divider line
  doc.setDrawColor(accentColor[0], accentColor[1], accentColor[2]);
  doc.setLineWidth(1.5);
  doc.line(20, 122, 60, 122);
  
  // Metadata Details
  doc.setFontSize(10);
  doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
  doc.setFont('helvetica', 'normal');
  
  const detailsY = 140;
  doc.setFont('helvetica', 'bold');
  doc.text('Import Source:', 20, detailsY);
  doc.setFont('helvetica', 'normal');
  doc.text(project.source.toUpperCase(), 55, detailsY);
  
  doc.setFont('helvetica', 'bold');
  doc.text('Export Date:', 20, detailsY + 10);
  doc.setFont('helvetica', 'normal');
  doc.text(new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }), 55, detailsY + 10);
  
  doc.setFont('helvetica', 'bold');
  doc.text('Exported Cases:', 20, detailsY + 20);
  doc.setFont('helvetica', 'normal');
  doc.text(`${testCases.length} of ${project.totalTestCases} total cases`, 55, detailsY + 20);

  // Disclaimer bottom text
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184); // Slate 400
  doc.text('This report is generated dynamically from test specification imports. Confidential document.', 20, pageHeight - 20);
  
  // --- 2. SUMMARY TABLE ---
  doc.addPage();
  
  doc.setFontSize(14);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.setFont('helvetica', 'bold');
  doc.text('1. Test Case Summary', 20, 22);
  
  const summaryHeaders = [['ID', 'Title', 'Suite', 'Priority', 'Status']];
  const summaryBody = testCases.map(tc => [
    tc.id,
    tc.title,
    tc.suite || '-',
    tc.priority.toUpperCase(),
    tc.status.toUpperCase()
  ]);

  autoTable(doc, {
    startY: 27,
    head: summaryHeaders,
    body: summaryBody,
    theme: 'striped',
    headStyles: {
      fillColor: primaryColor as any,
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8.5,
      cellPadding: 3,
    },
    bodyStyles: {
      fontSize: 8,
      textColor: [51, 65, 85],
      cellPadding: 2.5,
    },
    columnStyles: {
      0: { cellWidth: 18, fontStyle: 'bold' },
      1: { cellWidth: 72 },
      2: { cellWidth: 40 },
      3: { cellWidth: 20 },
      4: { cellWidth: 20 },
    },
    margin: { left: 20, right: 20 },
  });

  // --- 3. DETAILED TEST CASE PAGES ---
  testCases.forEach((tc, idx) => {
    doc.addPage();
    
    // Top banner for individual testcase
    doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
    doc.rect(20, 16, pageWidth - 40, 18, 'F');
    
    doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text(`TEST CASE DETAILS: ${tc.id}`, 24, 22);
    
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    
    let titleStr = tc.title;
    if (titleStr.length > 75) {
      titleStr = titleStr.substring(0, 72) + '...';
    }
    doc.text(titleStr, 24, 29);

    // Meta details grid table
    const metaData = [
      [
        { content: 'Suite:', styles: { fontStyle: 'bold' as const } }, tc.suite || '-',
        { content: 'Priority:', styles: { fontStyle: 'bold' as const } }, tc.priority.toUpperCase(),
      ],
      [
        { content: 'Section:', styles: { fontStyle: 'bold' as const } }, tc.section || '-',
        { content: 'Severity:', styles: { fontStyle: 'bold' as const } }, tc.severity.toUpperCase(),
      ],
      [
        { content: 'Type:', styles: { fontStyle: 'bold' as const } }, tc.type.toUpperCase(),
        { content: 'Status:', styles: { fontStyle: 'bold' as const } }, tc.status.toUpperCase(),
      ],
      [
        { content: 'Automation:', styles: { fontStyle: 'bold' as const } }, tc.automation.toUpperCase(),
        { content: 'Tags:', styles: { fontStyle: 'bold' as const } }, tc.tags.join(', ') || '-',
      ]
    ];

    autoTable(doc, {
      startY: 38,
      body: metaData,
      theme: 'plain',
      styles: {
        fontSize: 8,
        cellPadding: 1.5,
        textColor: [71, 85, 105],
      },
      columnStyles: {
        0: { cellWidth: 25 },
        1: { cellWidth: 65 },
        2: { cellWidth: 25 },
        3: { cellWidth: 55 },
      },
      margin: { left: 20, right: 20 },
    });

    let currentY = (doc as any).lastAutoTable.finalY + 8;

    // Description
    if (tc.description) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
      doc.text('Description', 20, currentY);
      currentY += 4;
      
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(51, 65, 85);
      const descLines = doc.splitTextToSize(tc.description, pageWidth - 40);
      doc.text(descLines, 20, currentY);
      currentY += (descLines.length * 4) + 6;
    }

    // Preconditions
    if (tc.precondition) {
      // Check for space
      if (currentY > pageHeight - 30) {
        doc.addPage();
        currentY = 20;
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
      doc.text('Preconditions', 20, currentY);
      currentY += 4;
      
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(51, 65, 85);
      const precLines = doc.splitTextToSize(tc.precondition, pageWidth - 40);
      doc.text(precLines, 20, currentY);
      currentY += (precLines.length * 4) + 6;
    }

    // Expected Result (if no steps are present)
    if (tc.expectedResult && tc.steps.length === 0) {
      if (currentY > pageHeight - 30) {
        doc.addPage();
        currentY = 20;
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
      doc.text('Expected Result', 20, currentY);
      currentY += 4;
      
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(51, 65, 85);
      const expLines = doc.splitTextToSize(tc.expectedResult, pageWidth - 40);
      doc.text(expLines, 20, currentY);
      currentY += (expLines.length * 4) + 6;
    }

    // Test Data
    if (tc.testData) {
      if (currentY > pageHeight - 30) {
        doc.addPage();
        currentY = 20;
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
      doc.text('Test Data', 20, currentY);
      currentY += 4;
      
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(51, 65, 85);
      const dataLines = doc.splitTextToSize(tc.testData, pageWidth - 40);
      doc.text(dataLines, 20, currentY);
      currentY += (dataLines.length * 4) + 6;
    }

    // Action Steps Table
    if (tc.steps && tc.steps.length > 0) {
      if (currentY > pageHeight - 40) {
        doc.addPage();
        currentY = 20;
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
      doc.text('Action Steps', 20, currentY);
      
      const stepHeaders = [['Step', 'Action / Step Description', 'Test Data', 'Expected Result']];
      const stepBody = tc.steps.map(step => [
        step.stepNumber.toString(),
        step.action || '-',
        step.testData || '-',
        step.expectedResult || '-'
      ]);

      autoTable(doc, {
        startY: currentY + 3,
        head: stepHeaders,
        body: stepBody,
        theme: 'striped',
        headStyles: {
          fillColor: secondaryColor as any,
          textColor: [255, 255, 255],
          fontStyle: 'bold',
          fontSize: 7.5,
          cellPadding: 2,
        },
        bodyStyles: {
          fontSize: 7.5,
          textColor: [51, 65, 85],
          cellPadding: 2,
        },
        columnStyles: {
          0: { cellWidth: 12, fontStyle: 'bold' },
          1: { cellWidth: 65 },
          2: { cellWidth: 40 },
          3: { cellWidth: 53 },
        },
        margin: { left: 20, right: 20 },
      });
      
      currentY = (doc as any).lastAutoTable.finalY + 8;
    }

    // Expected Result (if there are steps and expectedResult is present)
    if (tc.expectedResult && tc.steps.length > 0) {
      if (currentY > pageHeight - 30) {
        doc.addPage();
        currentY = 20;
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
      doc.text('Overall Expected Result', 20, currentY);
      currentY += 4;
      
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(51, 65, 85);
      const expLines = doc.splitTextToSize(tc.expectedResult, pageWidth - 40);
      doc.text(expLines, 20, currentY);
    }
    
    // Add page numbers
    const pageCount = (doc as any).internal.getNumberOfPages();
    doc.setFontSize(7.5);
    doc.setTextColor(148, 163, 184);
    doc.setFont('helvetica', 'italic');
    doc.text(`Page ${idx + 3} of ${pageCount}`, pageWidth - 35, pageHeight - 10);
  });
  
  // Format running headers/footers on all pages (except cover)
  const totalPages = (doc as any).internal.getNumberOfPages();
  for (let i = 2; i <= totalPages; i++) {
    doc.setPage(i);
    
    // Top running header
    doc.setFontSize(7.5);
    doc.setTextColor(148, 163, 184);
    doc.setFont('helvetica', 'normal');
    doc.text(`Project: ${project.name}`, 20, 10);
    
    doc.setDrawColor(241, 245, 249); // Slate 100
    doc.setLineWidth(0.5);
    doc.line(20, 12, pageWidth - 20, 12);
    
    // Bottom running footer
    doc.text('Test Case Viewer', 20, pageHeight - 10);
    doc.line(20, pageHeight - 13, pageWidth - 20, pageHeight - 13);
  }

  // Trigger browser download
  const safeName = project.name.replace(/[^a-z0-9]/gi, '_').toLowerCase();
  doc.save(`${safeName}_testcases.pdf`);
};
