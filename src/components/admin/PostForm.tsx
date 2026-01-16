'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { postSchema } from '@/lib/validations';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import dynamic from 'next/dynamic';
import { slugify } from '@/lib/utils';
import { ArrowLeft, Save, Eye, Send, Trash } from 'lucide-react';
import Link from 'next/link';

const MDEditor = dynamic(
  () => import('@uiw/react-md-editor').then((mod) => mod.default),
  { ssr: false }
);

interface PostFormProps {
  initialData?: any;
  tags: { id: string; name: string }[];
}

export default function PostForm({ initialData, tags }: PostFormProps) {
  const [content, setContent] = useState(initialData?.content || '');
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const router = useRouter();

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: initialData?.title || '',
      slug: initialData?.slug || '',
      excerpt: initialData?.excerpt || '',
      content: initialData?.content || '',
      coverImage: initialData?.coverImage || '',
      published: initialData?.published || false,
      featured: initialData?.featured || false,
      tags: initialData?.tags?.map((t: any) => t.id) || [],
    }
  });

  // Добавим лог ошибок валидации
  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      console.log("Validation errors:", errors);
    }
  }, [errors]);

  const coverImage = watch('coverImage');

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      console.log("Upload response:", data);
      if (data.url) {
        setValue('coverImage', data.url, { shouldValidate: true });
      }
    } catch (err) {
      console.error('Upload failed:', err);
    } finally {
      setUploading(false);
    }
  };

  const title = watch('title');

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setValue('title', value);
    if (!initialData) {
      setValue('slug', slugify(value));
    }
  };

  const onSubmit = async (data: any) => {
    setLoading(true);
    console.log("Submitting data:", { ...data, content });
    try {
      const url = initialData 
        ? `/api/posts/${initialData.id}` 
        : '/api/posts';
      const method = initialData ? 'PATCH' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, content }),
      });

      const result = await response.json();

      if (response.ok) {
        console.log("Post saved successfully:", result);
        router.push('/admin/posts');
        router.refresh();
      } else {
        console.error("Server error:", result);
        alert(`Error: ${result.error || 'Failed to save post'}`);
      }
    } catch (err) {
      console.error("Request failed:", err);
      alert('Network error or server is down');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <Link href="/admin/posts">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-2xl font-bold">{initialData ? 'Edit Post' : 'New Post'}</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button type="button" variant="outline" size="sm" onClick={() => router.push('/admin/posts')}>
            Cancel
          </Button>
          <Button type="submit" size="sm" loading={loading} className="gap-2">
            <Save className="h-4 w-4" /> Save Post
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="space-y-4">
              <Input
                label="Title"
                placeholder="Enter post title"
                {...register('title')}
                onChange={handleTitleChange}
                error={errors.title?.message as string}
              />
              <Input
                label="Slug"
                placeholder="post-slug"
                {...register('slug')}
                error={errors.slug?.message as string}
                hint="Auto-generated from title"
              />
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">Cover Image</label>
                <div className="flex flex-col gap-4">
                  {coverImage && (
                    <div className="relative aspect-video w-full max-w-md rounded-lg overflow-hidden border">
                      <img src={coverImage} alt="Cover preview" className="object-cover w-full h-full" />
                      <button 
                        type="button" 
                        onClick={() => setValue('coverImage', '')}
                        className="absolute top-2 right-2 p-1 bg-red-600 text-white rounded-full hover:bg-red-700"
                      >
                        <Trash className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    disabled={uploading}
                    className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                  />
                  {uploading && <p className="text-xs text-gray-500">Uploading...</p>}
                  <input type="hidden" {...register('coverImage')} />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">Excerpt</label>
                <textarea
                  className="flex min-h-[100px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="Short description of the post"
                  {...register('excerpt')}
                />
                {errors.excerpt?.message && <p className="text-xs text-red-500">{errors.excerpt.message as string}</p>}
              </div>
            </div>
          </Card>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Content</label>
            <div data-color-mode="light">
              <MDEditor
                value={content}
                onChange={(val) => {
                  const newValue = val || '';
                  setContent(newValue);
                  setValue('content', newValue, { shouldValidate: true });
                }}
                height={500}
                preview="edit"
              />
              <input type="hidden" {...register('content')} />
            </div>
            {errors.content?.message && <p className="text-xs text-red-500">{errors.content.message as string}</p>}
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <h3 className="font-semibold mb-4">Publish Settings</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Published</label>
                <input type="checkbox" {...register('published')} className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600" />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Featured</label>
                <input type="checkbox" {...register('featured')} className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600" />
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="font-semibold mb-4">Tags</h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {tags.map((tag) => (
                <label key={tag.id} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    value={tag.id}
                    {...register('tags')}
                    className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600"
                  />
                  {tag.name}
                </label>
              ))}
              {tags.length === 0 && <p className="text-xs text-gray-500 italic">No tags found. Go to Tags page to create some.</p>}
            </div>
          </Card>
        </div>
      </div>
    </form>
  );
}
