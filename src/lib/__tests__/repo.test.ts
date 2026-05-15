import { describe, it, expect } from 'vitest';
import { stripProtocol, truncateMiddle } from '../repo';

describe('stripProtocol', () => {
  it('strips https://', () => {
    expect(stripProtocol('https://github.com/org/repo')).toBe(
      'github.com/org/repo',
    );
  });

  it('strips http://', () => {
    expect(stripProtocol('http://example.com')).toBe('example.com');
  });

  it('returns as-is when no protocol', () => {
    expect(stripProtocol('github.com/org/repo')).toBe('github.com/org/repo');
  });
});

describe('truncateMiddle', () => {
  it('returns the string unchanged when under maxLen', () => {
    expect(truncateMiddle('short', 10)).toBe('short');
  });

  it('returns the string unchanged when equal to maxLen', () => {
    expect(truncateMiddle('12345', 5)).toBe('12345');
  });

  it('truncates with ellipsis when over maxLen', () => {
    const result = truncateMiddle('abcdefghij', 5);
    expect(result).toContain('\u2026');
    expect(result.length).toBeLessThanOrEqual(5);
  });

  it('preserves start and end characters', () => {
    const result = truncateMiddle('abcdefghij', 7);
    expect(result.startsWith('abc')).toBe(true);
    expect(result.endsWith('hij')).toBe(true);
  });
});
