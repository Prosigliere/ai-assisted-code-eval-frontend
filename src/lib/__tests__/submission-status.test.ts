import { describe, it, expect } from 'vitest';
import { toPillStatus, statusLabel, isTerminal } from '../submission-status';
import type { SubmissionStatus } from '@/api/generated';

describe('toPillStatus', () => {
  it.each([
    ['pending', 'pending'],
    ['in_progress', 'in-progress'],
    ['complete', 'complete'],
    ['error', 'failed'],
  ] as [SubmissionStatus, string][])('maps %s → %s', (input, expected) => {
    expect(toPillStatus(input)).toBe(expected);
  });
});

describe('statusLabel', () => {
  it.each([
    ['pending', 'Pending'],
    ['in_progress', 'In progress'],
    ['complete', 'Complete'],
    ['error', 'Failed'],
  ] as [SubmissionStatus, string][])('maps %s → %s', (input, expected) => {
    expect(statusLabel(input)).toBe(expected);
  });
});

describe('isTerminal', () => {
  it('returns true for complete', () => {
    expect(isTerminal('complete')).toBe(true);
  });

  it('returns true for error', () => {
    expect(isTerminal('error')).toBe(true);
  });

  it('returns false for pending', () => {
    expect(isTerminal('pending')).toBe(false);
  });

  it('returns false for in_progress', () => {
    expect(isTerminal('in_progress')).toBe(false);
  });
});
