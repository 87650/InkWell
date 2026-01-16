'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Plus, Trash, Edit, Tag as TagIcon } from 'lucide-react';
import { slugify } from '@/lib/utils';

export default function AdminTagsPage() {
  const [tags, setTags] = useState<any[]>([]);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [color, setColor] = useState('#6366f1');
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    fetchTags();
  }, []);

  const fetchTags = async () => {
    const res = await fetch('/api/tags');
    const data = await res.json();
    setTags(data);
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    if (!editingId) {
      setSlug(slugify(e.target.value));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const url = editingId ? `/api/tags/${editingId}` : '/api/tags';
      const method = editingId ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, slug, color }),
      });

      if (res.ok) {
        setName('');
        setSlug('');
        setColor('#6366f1');
        setEditingId(null);
        fetchTags();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteTag = async (id: string) => {
    if (!confirm('Are you sure you want to delete this tag?')) return;
    
    const res = await fetch(`/api/tags/${id}`, { method: 'DELETE' });
    if (res.ok) fetchTags();
  };

  const startEdit = (tag: any) => {
    setEditingId(tag.id);
    setName(tag.name);
    setSlug(tag.slug);
    setColor(tag.color);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Tags</h1>
        <p className="text-gray-500">Organize your posts with categories and tags.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="h-fit">
          <h2 className="text-lg font-bold mb-6">{editingId ? 'Edit Tag' : 'Create New Tag'}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Name"
              placeholder="Technology"
              value={name}
              onChange={handleNameChange}
              required
            />
            <Input
              label="Slug"
              placeholder="technology"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              required
            />
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Color</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="h-10 w-20 p-1 rounded border border-gray-300"
                />
                <Input
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  placeholder="#6366f1"
                />
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              {editingId && (
                <Button type="button" variant="ghost" fullWidth onClick={() => {
                  setEditingId(null);
                  setName('');
                  setSlug('');
                  setColor('#6366f1');
                }}>
                  Cancel
                </Button>
              )}
              <Button type="submit" fullWidth loading={loading}>
                {editingId ? 'Update Tag' : 'Create Tag'}
              </Button>
            </div>
          </form>
        </Card>

        <Card className="lg:col-span-2" padding="none">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b dark:border-gray-800 bg-gray-50 dark:bg-slate-800/50">
                <th className="px-6 py-4 text-sm font-semibold">Tag</th>
                <th className="px-6 py-4 text-sm font-semibold">Slug</th>
                <th className="px-6 py-4 text-sm font-semibold text-center">Posts</th>
                <th className="px-6 py-4 text-sm font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-gray-800">
              {tags.map((tag) => (
                <tr key={tag.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div 
                        className="h-4 w-4 rounded-full" 
                        style={{ backgroundColor: tag.color }}
                      />
                      <span className="font-medium">{tag.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {tag.slug}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 text-center">
                    {tag._count?.posts || 0}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm" onClick={() => startEdit(tag)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600" onClick={() => deleteTag(tag.id)}>
                        <Trash className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              {tags.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-gray-500 italic">
                    No tags created yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}
