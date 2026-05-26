import { describe, it, expect, vi } from 'vitest';
import {
  SubmissionStatus,
  type ReportDto,
  type SubmissionDetailDto,
} from '@/api/generated';

// jsPDF detects Node (vitest) and `save()` writes the PDF to disk. Stub only
// `save` so exportReportPdf can be exercised without emitting files; all real
// rendering (text, shapes, output) is preserved for the buildReportPdf tests.
vi.mock('jspdf', async (importActual) => {
  const actual = await importActual<typeof import('jspdf')>();
  class TestJsPDF extends actual.jsPDF {
    constructor(...args: ConstructorParameters<typeof actual.jsPDF>) {
      super(...args);
      (this as { save: () => unknown }).save = () => this;
    }
  }
  return { ...actual, jsPDF: TestJsPDF, default: TestJsPDF };
});
import {
  buildReportPdf,
  canExportReport,
  exportReportPdf,
  reportPdfFilename,
  slugifyName,
} from '../export-report-pdf';

function makeReport(overrides: Partial<ReportDto> = {}): ReportDto {
  return {
    id: 'r1',
    summary: 'Solid work.',
    rubricScore: {
      codeQuality: 90,
      architecture: 88,
      testingAndCoverage: 85,
      readability: 92,
      problemSolving: 89,
    },
    followUpQuestions: ['Why this approach?'],
    createdAt: '2026-04-15T09:00:00Z',
    updatedAt: '2026-04-15T09:00:00Z',
    ...overrides,
  };
}

function makeSubmission(
  overrides: Partial<SubmissionDetailDto> = {},
): SubmissionDetailDto {
  return {
    id: 's1',
    candidateName: 'Jane Doe',
    candidateAvatarUrl: null,
    submissionRepo: 'https://github.com/jane/repo',
    score: 88,
    status: SubmissionStatus.complete,
    createdAt: '2026-04-15T09:00:00Z',
    report: makeReport(),
    ...overrides,
  };
}

function pdfHeader(doc: import('jspdf').jsPDF): string {
  const bytes = new Uint8Array(doc.output('arraybuffer'));
  return String.fromCharCode(...bytes.subarray(0, 5));
}

describe('slugifyName', () => {
  it('lowercases and hyphenates spaces', () => {
    expect(slugifyName('Jane Doe')).toBe('jane-doe');
  });

  it('strips accents and punctuation', () => {
    expect(slugifyName('José  Núñez-O’Brien')).toBe('jose-nunez-o-brien');
  });

  it('falls back to "candidate" for empty/symbol-only names', () => {
    expect(slugifyName('   ')).toBe('candidate');
    expect(slugifyName('!!!')).toBe('candidate');
  });
});

describe('reportPdfFilename', () => {
  it('combines a slugged name with the generation date', () => {
    const name = reportPdfFilename(
      makeSubmission(),
      new Date('2026-05-22T12:00:00Z'),
    );
    expect(name).toBe('code-review-jane-doe-2026-05-22.pdf');
  });

  it('zero-pads month and day', () => {
    const name = reportPdfFilename(
      makeSubmission({ candidateName: 'Al' }),
      new Date(2026, 0, 5),
    );
    expect(name).toBe('code-review-al-2026-01-05.pdf');
  });
});

describe('canExportReport', () => {
  it('is true for a complete submission with a report', () => {
    expect(canExportReport(makeSubmission())).toBe(true);
  });

  it('is false when there is no report', () => {
    expect(canExportReport(makeSubmission({ report: null }))).toBe(false);
  });

  it('is false when the status is not complete', () => {
    expect(
      canExportReport(makeSubmission({ status: SubmissionStatus.in_progress })),
    ).toBe(false);
  });

  it('is false for undefined', () => {
    expect(canExportReport(undefined)).toBe(false);
  });
});

describe('buildReportPdf', () => {
  it('renders a single-page PDF for a typical submission', async () => {
    const doc = await buildReportPdf(makeSubmission());
    expect(pdfHeader(doc)).toBe('%PDF-');
    expect(doc.getNumberOfPages()).toBe(1);
  });

  it('paginates long reports across multiple pages', async () => {
    const doc = await buildReportPdf(
      makeSubmission({
        report: makeReport({
          summary:
            'The candidate demonstrates a solid grasp of data flow and idiomatic hooks usage. '.repeat(
              30,
            ),
          followUpQuestions: Array.from(
            { length: 14 },
            (_, i) =>
              `Question ${i + 1}: ${'how would you scale this further while keeping it testable '.repeat(3)}?`,
          ),
        }),
      }),
    );
    expect(pdfHeader(doc)).toBe('%PDF-');
    expect(doc.getNumberOfPages()).toBeGreaterThan(1);
  });

  it('handles a missing overall score, a zero rubric value, and no questions', async () => {
    const doc = await buildReportPdf(
      makeSubmission({
        score: null,
        report: makeReport({
          rubricScore: {
            codeQuality: 0,
            architecture: 50,
            testingAndCoverage: 70,
            readability: 85,
            problemSolving: 95,
          },
          followUpQuestions: [],
        }),
      }),
    );
    expect(pdfHeader(doc)).toBe('%PDF-');
    expect(doc.getNumberOfPages()).toBe(1);
  });

  it('rejects when there is no completed report', async () => {
    await expect(
      buildReportPdf(makeSubmission({ report: null })),
    ).rejects.toThrow(/no completed report/i);
  });
});

describe('exportReportPdf', () => {
  it('builds and saves the report end-to-end without throwing', async () => {
    await expect(
      exportReportPdf(makeSubmission({ candidateName: 'Jane Doe' })),
    ).resolves.toBeUndefined();
  });

  it('propagates the error for submissions without a report', async () => {
    await expect(exportReportPdf(undefined)).rejects.toThrow();
  });
});
