import { describe, it, expect } from 'vitest';
import { SubmissionStatus, type SubmissionDetailDto } from '@/api/generated';
import {
  canExportReport,
  reportPdfFilename,
  slugifyName,
} from '../export-report-pdf';

function makeSubmission(
  overrides: Partial<SubmissionDetailDto> = {},
): SubmissionDetailDto {
  return {
    id: 's1',
    candidateName: 'Jane Doe',
    submissionRepo: 'https://github.com/jane/repo',
    score: 88,
    status: SubmissionStatus.complete,
    createdAt: '2026-04-15T09:00:00Z',
    report: {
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
    },
    ...overrides,
  };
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
