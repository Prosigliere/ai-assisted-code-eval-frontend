import { describe, it, expect } from 'vitest';
import {
  pollWhileListPending,
  pollWhileSubmissionPending,
  POLL_INTERVAL,
} from '../poll-while-pending';
import type { SubmissionDto } from '@/api/generated';

const sub = (status: SubmissionDto['status']): SubmissionDto => ({
  id: 'test',
  candidateName: 'Test',
  submissionRepo: 'https://github.com/test/repo',
  status,
  score: null,
  createdAt: '2026-01-01T00:00:00Z',
});

describe('pollWhileListPending', () => {
  it('returns false for undefined', () => {
    expect(pollWhileListPending(undefined)).toBe(false);
  });

  it('returns false for empty array', () => {
    expect(pollWhileListPending([])).toBe(false);
  });

  it('returns false when all terminal', () => {
    expect(pollWhileListPending([sub('complete'), sub('error')])).toBe(false);
  });

  it('returns false when only pending submissions are present', () => {
    expect(pollWhileListPending([sub('pending'), sub('complete')])).toBe(false);
  });

  it('returns the interval when any is in_progress', () => {
    expect(pollWhileListPending([sub('in_progress')])).toBe(POLL_INTERVAL);
    expect(pollWhileListPending([sub('pending'), sub('in_progress')])).toBe(
      POLL_INTERVAL,
    );
  });
});

describe('pollWhileSubmissionPending', () => {
  it('stops polling while status is unknown', () => {
    expect(pollWhileSubmissionPending(undefined)).toBe(false);
  });

  it('polls only while in_progress', () => {
    expect(pollWhileSubmissionPending('in_progress')).toBe(POLL_INTERVAL);
    expect(pollWhileSubmissionPending('pending')).toBe(false);
  });

  it('stops polling for terminal statuses', () => {
    expect(pollWhileSubmissionPending('complete')).toBe(false);
    expect(pollWhileSubmissionPending('error')).toBe(false);
  });
});
