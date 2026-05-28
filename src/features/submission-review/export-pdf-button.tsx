import { useState } from 'react';
import { toast } from 'sonner';
import type { SubmissionDetailDto } from '@/api/generated';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { canExportReport, exportReportPdf } from '@/lib/export-report-pdf';
import { cn } from '@/lib/utils';

interface ExportPdfButtonProps {
  submission: SubmissionDetailDto | undefined;
}

export function ExportPdfButton({ submission }: ExportPdfButtonProps) {
  const [isExporting, setIsExporting] = useState(false);
  const canExport = canExportReport(submission);

  const handleExport = async () => {
    if (!canExport || isExporting) return;
    setIsExporting(true);
    try {
      await exportReportPdf(submission);
    } catch {
      toast.error('Failed to export PDF report');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <Button
      variant="primary"
      onClick={() => void handleExport()}
      disabled={!canExport || isExporting}
      className="h-10 w-full gap-2 rounded-md px-4 text-base font-semibold sm:w-auto"
    >
      <Icon
        name={isExporting ? 'refresh' : 'download'}
        className={cn('size-3.5', isExporting && 'animate-spin')}
      />
      {isExporting ? 'Exporting…' : 'Export PDF report'}
    </Button>
  );
}
