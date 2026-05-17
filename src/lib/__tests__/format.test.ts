import { describe, it, expect } from 'vitest';
import { formatScore, formatDate, formatDateTime } from '../format';

describe('formatScore', () => {
  it('returns — for null', () => {
    expect(formatScore(null)).toBe('—');
  });

  it('returns — for undefined', () => {
    expect(formatScore(undefined)).toBe('—');
  });

  describe('scale 100 (default)', () => {
    it('rounds to integer', () => {
      expect(formatScore(76.4)).toBe('76');
    });

    it('rounds up', () => {
      expect(formatScore(76.6)).toBe('77');
    });

    it('handles 0', () => {
      expect(formatScore(0)).toBe('0');
    });

    it('handles 100', () => {
      expect(formatScore(100)).toBe('100');
    });
  });

  describe('scale 10', () => {
    it('formats to one decimal', () => {
      expect(formatScore(8.5, 10)).toBe('8.5');
    });

    it('formats integer with .0', () => {
      expect(formatScore(9, 10)).toBe('9.0');
    });
  });
});

describe('formatDate', () => {
  it('formats a valid ISO string', () => {
    const result = formatDate('2026-04-01T10:00:00Z');
    expect(result).toContain('Apr');
    expect(result).toContain('2026');
  });

  it('returns — for invalid date', () => {
    expect(formatDate('not-a-date')).toBe('—');
  });

  it('formats a Date object', () => {
    const result = formatDate(new Date('2026-12-25T00:00:00Z'));
    expect(result).toContain('Dec');
    expect(result).toContain('2026');
  });
});

describe('formatDateTime', () => {
  it('formats a valid ISO string with time', () => {
    const result = formatDateTime('2026-04-01T10:00:00Z');
    expect(result).toContain('Apr');
    expect(result).toContain('2026');
  });

  it('returns — for invalid date', () => {
    expect(formatDateTime('garbage')).toBe('—');
  });

  it('formats a Date object', () => {
    const result = formatDateTime(new Date('2026-04-01T10:00:00Z'));
    expect(result).toContain('Apr');
    expect(result).toContain('2026');
  });
});
