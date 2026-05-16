import { describe, it, expect } from 'vitest';
import { pollWhilePending } from '../usePollWhilePending';
import type { SubmissionDto } from '@/api/generated';

const sub = (status: SubmissionDto['status']): SubmissionDto => ({
  id: 'test',
  candidateName: 'Test',
  submissionRepo: 'https://github.com/test/repo',
  status,
  score: null,
  createdAt: '2026-01-01T00:00:00Z',
});

describe('pollWhilePending', () => {
  it('returns false for undefined', () => {
    expect(pollWhilePending(undefined)).toBe(false);
  });

  it('returns false for empty array', () => {
    expect(pollWhilePending([])).toBe(false);
  });

  it('returns false when all terminal', () => {
    expect(pollWhilePending([sub('complete'), sub('error')])).toBe(false);
  });

  it('returns 3000 when any is pending', () => {
    expect(pollWhilePending([sub('pending'), sub('complete')])).toBe(3000);
  });

  it('returns 3000 when any is in_progress', () => {
    expect(pollWhilePending([sub('in_progress')])).toBe(3000);
  });
});
