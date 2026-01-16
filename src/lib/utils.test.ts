import { describe, it, expect } from 'vitest';
import { cn, formatDate, slugify, calculateReadingTime } from './utils';

describe('utils', () => {
  describe('cn', () => {
    it('should merge class names', () => {
      expect(cn('a', 'b')).toBe('a b');
      expect(cn('a', { b: true, c: false })).toBe('a b');
    });

    it('should merge tailwind classes correctly', () => {
      expect(cn('px-2 py-2', 'p-4')).toBe('p-4');
    });
  });

  describe('formatDate', () => {
    it('should format date correctly', () => {
      const date = new Date('2026-01-16');
      // Depending on locale, but standard en-US should be Jan 16, 2026
      expect(formatDate(date)).toMatch(/Jan 16, 2026/);
    });

    it('should handle string dates', () => {
      expect(formatDate('2026-01-16')).toMatch(/Jan 16, 2026/);
    });
  });

  describe('slugify', () => {
    it('should convert text to slug', () => {
      expect(slugify('Hello World')).toBe('hello-world');
      expect(slugify('Next.js is Awesome!')).toBe('nextjs-is-awesome');
      expect(slugify('  Trim and Lower  ')).toBe('trim-and-lower');
    });
  });

  describe('calculateReadingTime', () => {
    it('should return 1 for short content', () => {
      expect(calculateReadingTime('short text')).toBe(1);
    });

    it('should calculate reading time for longer content', () => {
      const words = Array(400).fill('word').join(' ');
      expect(calculateReadingTime(words)).toBe(2);
    });
  });
});
