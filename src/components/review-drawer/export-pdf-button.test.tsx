import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SubmissionStatus, type SubmissionDetailDto } from '@/api/generated';
import { exportReportPdf } from '@/lib/export-report-pdf';
import { toast } from 'sonner';
import { ExportPdfButton } from './export-pdf-button';

vi.mock('@/lib/export-report-pdf', async (importActual) => ({
  ...(await importActual<typeof import('@/lib/export-report-pdf')>()),
  exportReportPdf: vi.fn(),
}));

vi.mock('sonner', () => ({ toast: { error: vi.fn() } }));

const exportMock = vi.mocked(exportReportPdf);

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
      followUpQuestions: [],
      createdAt: '2026-04-15T09:00:00Z',
      updatedAt: '2026-04-15T09:00:00Z',
    },
    ...overrides,
  };
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe('ExportPdfButton', () => {
  it('is disabled until a completed report is available', () => {
    render(<ExportPdfButton submission={makeSubmission({ report: null })} />);
    expect(
      screen.getByRole('button', { name: /export pdf report/i }),
    ).toBeDisabled();
  });

  it('exports the report on click and shows a transient loading state', async () => {
    let resolveExport = () => {};
    exportMock.mockImplementation(
      () =>
        new Promise<void>((resolve) => {
          resolveExport = resolve;
        }),
    );
    const user = userEvent.setup();
    const submission = makeSubmission();

    render(<ExportPdfButton submission={submission} />);
    await user.click(
      screen.getByRole('button', { name: /export pdf report/i }),
    );

    expect(exportMock).toHaveBeenCalledWith(submission);
    expect(screen.getByRole('button', { name: /exporting/i })).toBeDisabled();

    resolveExport();
    await waitFor(() =>
      expect(
        screen.getByRole('button', { name: /export pdf report/i }),
      ).toBeEnabled(),
    );
  });

  it('surfaces an error toast when the export fails', async () => {
    exportMock.mockRejectedValue(new Error('boom'));
    const user = userEvent.setup();

    render(<ExportPdfButton submission={makeSubmission()} />);
    await user.click(
      screen.getByRole('button', { name: /export pdf report/i }),
    );

    await waitFor(() =>
      expect(toast.error).toHaveBeenCalledWith('Failed to export PDF report'),
    );
  });
});
