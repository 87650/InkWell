import { describe, it, expect } from 'vitest';
import { loginSchema, tagSchema, postSchema } from './validations';

describe('validations', () => {
  describe('loginSchema', () => {
    it('should validate correct login data', () => {
      const result = loginSchema.safeParse({
        email: 'test@example.com',
        password: 'password123',
      });
      expect(result.success).toBe(true);
    });

    it('should fail on invalid email', () => {
      const result = loginSchema.safeParse({
        email: 'not-an-email',
        password: 'password123',
      });
      expect(result.success).toBe(false);
    });

    it('should fail on short password', () => {
      const result = loginSchema.safeParse({
        email: 'test@example.com',
        password: '123',
      });
      expect(result.success).toBe(false);
    });
  });

  describe('tagSchema', () => {
    it('should validate correct tag data', () => {
      const result = tagSchema.safeParse({
        name: 'React',
        slug: 'react',
        color: '#61DAFB',
      });
      expect(result.success).toBe(true);
    });

    it('should fail on invalid color hex', () => {
      const result = tagSchema.safeParse({
        name: 'React',
        slug: 'react',
        color: 'blue',
      });
      expect(result.success).toBe(false);
    });
  });

  describe('postSchema', () => {
    it('should validate correct post data', () => {
      const result = postSchema.safeParse({
        title: 'New Post',
        slug: 'new-post',
        excerpt: 'This is a short excerpt for the post.',
        content: 'This is the main content of the post which is longer.',
        tags: ['react', 'nextjs'],
      });
      expect(result.success).toBe(true);
    });

    it('should fail if title is too short', () => {
      const result = postSchema.safeParse({
        title: 'ab',
        slug: 'new-post',
        excerpt: 'This is a short excerpt for the post.',
        content: 'This is the main content of the post which is longer.',
      });
      expect(result.success).toBe(false);
    });
  });
});
