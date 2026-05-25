import { describe, it, expect } from 'vitest';
import { rubricTone, scoreToneColor } from '../rubric';

describe('rubricTone', () => {
  it('returns green for high score', () => {
    expect(rubricTone(90)).toBe('green');
  });

  it('returns amber for mid score', () => {
    expect(rubricTone(70)).toBe('amber');
  });

  it('returns red for low score', () => {
    expect(rubricTone(50)).toBe('red');
  });

  it('returns red for zero score', () => {
    expect(rubricTone(0)).toBe('red');
  });

  it('collapses gray to red when score is missing', () => {
    // scoreTone returns 'gray' only for null/undefined; rubricTone maps it to red
    expect(rubricTone(null as unknown as number)).toBe('red');
  });
});

describe('scoreToneColor', () => {
  it('returns green class for high score', () => {
    expect(scoreToneColor(90)).toBe('text-score-green-fg');
  });

  it('returns amber class for mid score', () => {
    expect(scoreToneColor(70)).toBe('text-score-amber-fg');
  });

  it('returns red class for low score', () => {
    expect(scoreToneColor(50)).toBe('text-score-red-fg');
  });

  it('returns muted class for null', () => {
    expect(scoreToneColor(null)).toBe('text-fg-subtle');
  });
});
