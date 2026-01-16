import { describe, it, expect, vi, beforeEach } from 'vitest';
import { POST, GET } from './route';
import { NextRequest } from 'next/server';

// Mock auth
vi.mock('@/lib/auth', () => ({
  auth: vi.fn(),
}));

// Mock prisma
vi.mock('@/lib/prisma', () => ({
  getRlsPrisma: vi.fn(),
}));

describe('Tags API Route', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('GET', () => {
    it('should return tags', async () => {
      const { auth } = await import('@/lib/auth');
      const { getRlsPrisma } = await import('@/lib/prisma');

      const mockTags = [{ id: '1', name: 'React' }];
      const mockPrisma = {
        tag: {
          findMany: vi.fn().mockResolvedValue(mockTags),
        },
      };

      (auth as any).mockResolvedValue({ user: { role: 'ADMIN' } });
      (getRlsPrisma as any).mockReturnValue(mockPrisma);

      const response = await GET();
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data).toEqual(mockTags);
      expect(mockPrisma.tag.findMany).toHaveBeenCalled();
    });
  });

  describe('POST', () => {
    it('should return 403 if user is not ADMIN', async () => {
      const { auth } = await import('@/lib/auth');
      
      (auth as any).mockResolvedValue({ user: { role: 'USER' } });

      const req = new NextRequest('http://localhost:3000/api/tags', {
        method: 'POST',
        body: JSON.stringify({ name: 'New Tag', slug: 'new-tag', color: '#000000' }),
      });

      const response = await POST(req);
      const data = await response.json();

      expect(response.status).toBe(403);
      expect(data.error).toBe('Forbidden');
    });

    it('should create a tag if user is ADMIN', async () => {
      const { auth } = await import('@/lib/auth');
      const { getRlsPrisma } = await import('@/lib/prisma');

      const mockTag = { id: '1', name: 'New Tag', slug: 'new-tag', color: '#000000' };
      const mockPrisma = {
        tag: {
          create: vi.fn().mockResolvedValue(mockTag),
        },
      };

      (auth as any).mockResolvedValue({ user: { role: 'ADMIN' } });
      (getRlsPrisma as any).mockReturnValue(mockPrisma);

      const req = new NextRequest('http://localhost:3000/api/tags', {
        method: 'POST',
        body: JSON.stringify({ name: 'New Tag', slug: 'new-tag', color: '#000000' }),
      });

      const response = await POST(req);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data).toEqual(mockTag);
      expect(mockPrisma.tag.create).toHaveBeenCalled();
    });
  });
});
