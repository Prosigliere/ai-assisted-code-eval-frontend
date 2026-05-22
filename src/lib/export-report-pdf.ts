import {
  SubmissionStatus,
  type RubricScoresDto,
  type SubmissionDetailDto,
} from '@/api/generated';
import { formatDate } from '@/lib/format';
import { RUBRIC_LABELS, rubricTone } from '@/lib/rubric';
import { scoreTone, type ScoreTone } from '@/lib/scoreTone';
import { stripProtocol } from '@/lib/repo';

/** RGB tuples mirroring the design tokens used in the on-screen report. */
type RGB = readonly [number, number, number];

const COLOR = {
  fg: [30, 32, 40],
  fgMuted: [77, 81, 104],
  fgSubtle: [107, 113, 136],
  fgFaint: [153, 161, 174],
  borderSoft: [224, 227, 235],
  trackBg: [240, 242, 247],
  primary: [37, 99, 235],
  primarySoft: [239, 246, 255],
  primaryStrong: [29, 78, 216],
} as const satisfies Record<string, RGB>;

/** Foreground colour per score tone (matches `--color-score-*-fg`). */
const TONE_FG: Record<ScoreTone, RGB> = {
  green: [21, 128, 61],
  amber: [146, 64, 14],
  red: [185, 28, 28],
  gray: [107, 113, 136],
};

/** Bar fill per rubric tone (matches `BAR_FILL` in lib/rubric). */
const TONE_BAR: Record<'green' | 'amber' | 'red', RGB> = {
  green: [22, 163, 74],
  amber: [245, 158, 11],
  red: [220, 38, 38],
};

/** A submission can be exported once its evaluation has produced a report. */
export function canExportReport(
  submission: SubmissionDetailDto | undefined,
): submission is SubmissionDetailDto & { report: NonNullable<unknown> } {
  return (
    submission != null &&
    submission.status === SubmissionStatus.complete &&
    submission.report != null
  );
}

/** Slugify a candidate name for use in a filename, e.g. "Jane Doe" -> "jane-doe". */
export function slugifyName(name: string): string {
  const slug = name
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug || 'candidate';
}

/** Deterministic download filename, e.g. "code-review-jane-doe-2026-05-22.pdf". */
export function reportPdfFilename(
  submission: SubmissionDetailDto,
  now: Date = new Date(),
): string {
  const date = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-');
  return `code-review-${slugifyName(submission.candidateName)}-${date}.pdf`;
}

// ─── PDF layout (A4, points) ─────────────────────────────────

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN_X = 56;
const MARGIN_TOP = 56;
const MARGIN_BOTTOM = 64;
const CONTENT_W = PAGE_W - MARGIN_X * 2;

type Doc = import('jspdf').jsPDF;

/** Tracks the vertical writing position and handles page breaks. */
class Layout {
  y = MARGIN_TOP;
  constructor(readonly doc: Doc) {}

  /** Start a new page if `needed` points won't fit before the bottom margin. */
  ensure(needed: number): void {
    if (this.y + needed > PAGE_H - MARGIN_BOTTOM) {
      this.doc.addPage();
      this.y = MARGIN_TOP;
    }
  }

  gap(amount: number): void {
    this.y += amount;
  }
}

function setColor(doc: Doc, [r, g, b]: RGB): void {
  doc.setTextColor(r, g, b);
}

function setFill(doc: Doc, [r, g, b]: RGB): void {
  doc.setFillColor(r, g, b);
}

/**
 * Write wrapped text, breaking across pages line-by-line so a long paragraph
 * never overflows. Returns nothing; advances the layout cursor.
 */
function writeParagraph(
  layout: Layout,
  text: string,
  opts: {
    size: number;
    color: RGB;
    style?: 'normal' | 'bold';
    width?: number;
    lineGap?: number;
  },
): void {
  const { doc } = layout;
  const { size, color, style = 'normal', width = CONTENT_W } = opts;
  doc.setFont('helvetica', style);
  doc.setFontSize(size);
  setColor(doc, color);
  const lineHeight = size * (opts.lineGap ?? 1.45);
  const lines = doc.splitTextToSize(text, width) as string[];
  for (const line of lines) {
    layout.ensure(lineHeight);
    doc.text(line, MARGIN_X, layout.y, { baseline: 'top' });
    layout.y += lineHeight;
  }
}

/** Uppercase, letter-spaced section label (mirrors `SectionHeading`). */
function writeSectionHeading(layout: Layout, label: string): void {
  layout.gap(20);
  layout.ensure(28);
  const { doc } = layout;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  setColor(doc, COLOR.fgSubtle);
  doc.text(label.toUpperCase(), MARGIN_X, layout.y, {
    baseline: 'top',
    charSpace: 0.8,
  });
  layout.y += 16;
}

function drawHeader(layout: Layout, submission: SubmissionDetailDto): void {
  const { doc } = layout;

  // Eyebrow
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  setColor(doc, COLOR.fgSubtle);
  doc.text('CODE REVIEW REPORT', MARGIN_X, layout.y, {
    baseline: 'top',
    charSpace: 0.9,
  });
  layout.y += 18;

  // Candidate name (left) + overall score (right, same baseline)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(24);
  setColor(doc, COLOR.fg);
  const nameLines = doc.splitTextToSize(
    submission.candidateName,
    CONTENT_W - 110,
  ) as string[];
  doc.text(nameLines, MARGIN_X, layout.y, { baseline: 'top' });

  if (submission.score != null) {
    const tone = scoreTone(submission.score, 100);
    const value = (submission.score / 10).toFixed(1);
    doc.setFontSize(30);
    setColor(doc, TONE_FG[tone]);
    const valueW = doc.getTextWidth(value);
    doc.setFontSize(13);
    const suffixW = doc.getTextWidth('/10');
    const right = PAGE_W - MARGIN_X;
    doc.setFontSize(30);
    doc.text(value, right - valueW - suffixW, layout.y, { baseline: 'top' });
    doc.setFontSize(13);
    setColor(doc, COLOR.fgFaint);
    doc.text('/10', right - suffixW, layout.y + 13, { baseline: 'top' });
  }

  layout.y += nameLines.length * 24 * 1.15 + 8;

  // Meta line
  const evaluatedAt = submission.report?.createdAt;
  const meta = [
    `Generated ${formatDate(new Date())}`,
    evaluatedAt ? `Evaluated ${formatDate(evaluatedAt)}` : null,
  ]
    .filter(Boolean)
    .join('   •   ');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  setColor(doc, COLOR.fgSubtle);
  doc.text(meta, MARGIN_X, layout.y, { baseline: 'top' });
  layout.y += 16;

  // Divider
  layout.y += 4;
  setFill(doc, COLOR.borderSoft);
  doc.rect(MARGIN_X, layout.y, CONTENT_W, 0.8, 'F');
  layout.y += 8;
}

function drawRubricScores(layout: Layout, scores: RubricScoresDto): void {
  writeSectionHeading(layout, 'Rubric Scores');
  const { doc } = layout;
  const keys = Object.keys(RUBRIC_LABELS) as (keyof RubricScoresDto)[];

  for (const key of keys) {
    const value = scores[key];
    const tone = rubricTone(value);
    const rowHeight = 32;
    layout.ensure(rowHeight);

    // Label + value on one line
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    setColor(doc, COLOR.fg);
    doc.text(RUBRIC_LABELS[key], MARGIN_X, layout.y, { baseline: 'top' });

    const valueText = `${value}%`;
    const valueW = doc.getTextWidth(valueText);
    doc.text(valueText, PAGE_W - MARGIN_X - valueW, layout.y, {
      baseline: 'top',
    });
    layout.y += 16;

    // Progress track + fill
    const barH = 5;
    const radius = barH / 2;
    setFill(doc, COLOR.trackBg);
    doc.roundedRect(MARGIN_X, layout.y, CONTENT_W, barH, radius, radius, 'F');
    const fillW = Math.max((CONTENT_W * value) / 100, value > 0 ? barH : 0);
    if (fillW > 0) {
      setFill(doc, TONE_BAR[tone]);
      doc.roundedRect(MARGIN_X, layout.y, fillW, barH, radius, radius, 'F');
    }
    layout.y += barH + 11;
  }
}

function drawFollowUpQuestions(layout: Layout, questions: string[]): void {
  if (questions.length === 0) return;
  writeSectionHeading(layout, 'Suggested Follow-up Questions');
  const { doc } = layout;

  const numberW = 22;
  const textX = MARGIN_X + numberW;
  const textW = CONTENT_W - numberW;
  const fontSize = 10;
  const lineHeight = fontSize * 1.45;

  questions.forEach((question, i) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(fontSize);
    const lines = doc.splitTextToSize(question, textW) as string[];

    // Keep the badge with the question's first line.
    layout.ensure(lineHeight + 4);
    const badgeY = layout.y;

    // Number badge
    setFill(doc, COLOR.primarySoft);
    doc.circle(MARGIN_X + 7, badgeY + 6, 7.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    setColor(doc, COLOR.primaryStrong);
    doc.text(String(i + 1), MARGIN_X + 7, badgeY + 6, {
      align: 'center',
      baseline: 'middle',
    });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(fontSize);
    setColor(doc, COLOR.fgMuted);
    lines.forEach((line, li) => {
      if (li > 0) layout.ensure(lineHeight);
      doc.text(line, textX, layout.y, { baseline: 'top' });
      layout.y += lineHeight;
    });
    layout.gap(8);
  });
}

function drawSubmissionLink(
  layout: Layout,
  submission: SubmissionDetailDto,
): void {
  writeSectionHeading(layout, 'Submission');
  const { doc } = layout;
  const label = stripProtocol(submission.submissionRepo);
  layout.ensure(16);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  setColor(doc, COLOR.primary);
  doc.textWithLink(label, MARGIN_X, layout.y, {
    url: submission.submissionRepo,
  });
  layout.y += 16;
}

function drawFooters(doc: Doc): void {
  const total = doc.getNumberOfPages();
  for (let page = 1; page <= total; page += 1) {
    doc.setPage(page);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    setColor(doc, COLOR.fgFaint);
    const y = PAGE_H - MARGIN_BOTTOM + 24;
    doc.text('AI-Assisted Code Eval', MARGIN_X, y, { baseline: 'middle' });
    const pageText = `Page ${page} of ${total}`;
    const w = doc.getTextWidth(pageText);
    doc.text(pageText, PAGE_W - MARGIN_X - w, y, { baseline: 'middle' });
  }
}

/**
 * Build a PDF review document for the submission. jsPDF is imported lazily so it
 * stays out of the main bundle until an export is requested.
 *
 * @throws if the submission has no completed report to export.
 */
export async function buildReportPdf(
  submission: SubmissionDetailDto | undefined,
): Promise<Doc> {
  if (!canExportReport(submission) || submission.report == null) {
    throw new Error('Submission has no completed report to export.');
  }
  const report = submission.report;

  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'pt', format: 'a4', compress: true });
  doc.setProperties({
    title: `Code Review – ${submission.candidateName}`,
    subject: 'AI-assisted code evaluation report',
    creator: 'AI-Assisted Code Eval',
  });

  const layout = new Layout(doc);
  drawHeader(layout, submission);

  writeSectionHeading(layout, 'Summary');
  writeParagraph(layout, report.summary, {
    size: 10.5,
    color: COLOR.fgMuted,
    lineGap: 1.55,
  });

  drawRubricScores(layout, report.rubricScore);
  drawFollowUpQuestions(layout, report.followUpQuestions);
  drawSubmissionLink(layout, submission);
  drawFooters(doc);

  return doc;
}

/**
 * Build and trigger a client-side download of a PDF review report for the given
 * submission.
 *
 * @throws if the submission has no completed report to export.
 */
export async function exportReportPdf(
  submission: SubmissionDetailDto | undefined,
): Promise<void> {
  const doc = await buildReportPdf(submission);
  doc.save(reportPdfFilename(submission as SubmissionDetailDto));
}
