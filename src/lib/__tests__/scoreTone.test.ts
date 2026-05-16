import { describe, it, expect } from 'vitest';
import { scoreTone } from '../scoreTone';

describe('scoreTone', () => {
  it('returns gray for null', () => {
    expect(scoreTone(null)).toBe('gray');
  });

  it('returns gray for undefined', () => {
    expect(scoreTone(undefined)).toBe('gray');
  });

  describe('scale 10 (default)', () => {
    it('returns green for 8.0', () => {
      expect(scoreTone(8.0)).toBe('green');
    });

    it('returns green for 10', () => {
      expect(scoreTone(10)).toBe('green');
    });

    it('returns amber for 6.5', () => {
      expect(scoreTone(6.5)).toBe('amber');
    });

    it('returns amber for 7.9', () => {
      expect(scoreTone(7.9)).toBe('amber');
    });

    it('returns red for 6.4', () => {
      expect(scoreTone(6.4)).toBe('red');
    });

    it('returns red for 0', () => {
      expect(scoreTone(0)).toBe('red');
    });
  });

  describe('scale 100', () => {
    it('returns green for 80', () => {
      expect(scoreTone(80, 100)).toBe('green');
    });

    it('returns green for 100', () => {
      expect(scoreTone(100, 100)).toBe('green');
    });

    it('returns amber for 65', () => {
      expect(scoreTone(65, 100)).toBe('amber');
    });

    it('returns amber for 79', () => {
      expect(scoreTone(79, 100)).toBe('amber');
    });

    it('returns red for 64', () => {
      expect(scoreTone(64, 100)).toBe('red');
    });

    it('returns red for 0', () => {
      expect(scoreTone(0, 100)).toBe('red');
    });
  });
});
