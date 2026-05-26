import { describe, it, expect } from 'vitest';
import { getAvatarColor, getChartColor, getInitials } from '../avatar';

describe('getInitials', () => {
  it('takes the first letter of the first two words, uppercased', () => {
    expect(getInitials('John Smith')).toBe('JS');
    expect(getInitials('david kim')).toBe('DK');
  });

  it('handles a single name', () => {
    expect(getInitials('Cher')).toBe('C');
  });

  it('ignores extra whitespace and caps at two initials', () => {
    expect(getInitials('Mary  Jane Watson')).toBe('MJ');
  });
});

describe('getAvatarColor', () => {
  it('returns a Tailwind class pair', () => {
    expect(getAvatarColor('John Smith')).toMatch(/^bg-\w+-100 text-\w+-700$/);
  });

  it('is deterministic for the same name', () => {
    expect(getAvatarColor('David Kim')).toBe(getAvatarColor('David Kim'));
  });
});

describe('getChartColor', () => {
  it('returns a Tailwind colour CSS variable reference', () => {
    expect(getChartColor('John Smith')).toMatch(/^var\(--color-\w+-500\)$/);
  });

  it('is deterministic for the same name', () => {
    expect(getChartColor('David Kim')).toBe(getChartColor('David Kim'));
  });

  it('keeps the avatar hue and chart hue on the same palette index', () => {
    // Both palettes have 8 entries indexed by the same hash, so two names that
    // share an avatar class must also share a chart colour.
    const names = ['John Smith', 'David Kim', 'Priya', 'Marcus', 'Aisha Patel'];
    for (const a of names) {
      for (const b of names) {
        if (getAvatarColor(a) === getAvatarColor(b)) {
          expect(getChartColor(a)).toBe(getChartColor(b));
        }
      }
    }
  });
});
