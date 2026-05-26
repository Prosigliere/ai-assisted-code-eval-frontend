import { describe, it, expect } from 'vitest';
import { verdictFor } from '../verdict';

describe('verdictFor', () => {
  it('returns Pending/gray for null or undefined', () => {
    expect(verdictFor(null)).toEqual({ label: 'Pending', tone: 'gray' });
    expect(verdictFor(undefined)).toEqual({ label: 'Pending', tone: 'gray' });
  });

  describe('scale 100 (default, API scale)', () => {
    it('returns Strong hire/green at 85 and above', () => {
      expect(verdictFor(85)).toEqual({ label: 'Strong hire', tone: 'green' });
      expect(verdictFor(100)).toEqual({ label: 'Strong hire', tone: 'green' });
    });

    it('returns Hire/green from 80 up to 85', () => {
      expect(verdictFor(80)).toEqual({ label: 'Hire', tone: 'green' });
      expect(verdictFor(84)).toEqual({ label: 'Hire', tone: 'green' });
    });

    it('returns Lean hire/amber from 65 up to 80', () => {
      expect(verdictFor(65)).toEqual({ label: 'Lean hire', tone: 'amber' });
      expect(verdictFor(79)).toEqual({ label: 'Lean hire', tone: 'amber' });
    });

    it('returns Mixed/amber from 55 up to 65', () => {
      expect(verdictFor(55)).toEqual({ label: 'Mixed', tone: 'amber' });
      expect(verdictFor(64)).toEqual({ label: 'Mixed', tone: 'amber' });
    });

    it('returns No hire/red below 55', () => {
      expect(verdictFor(54)).toEqual({ label: 'No hire', tone: 'red' });
      expect(verdictFor(0)).toEqual({ label: 'No hire', tone: 'red' });
    });
  });

  describe('scale 10', () => {
    it('maps the same bands on the 0-10 scale', () => {
      expect(verdictFor(9, 10)).toEqual({
        label: 'Strong hire',
        tone: 'green',
      });
      expect(verdictFor(8, 10)).toEqual({ label: 'Hire', tone: 'green' });
      expect(verdictFor(7, 10)).toEqual({ label: 'Lean hire', tone: 'amber' });
      expect(verdictFor(6, 10)).toEqual({ label: 'Mixed', tone: 'amber' });
      expect(verdictFor(4, 10)).toEqual({ label: 'No hire', tone: 'red' });
    });
  });
});
