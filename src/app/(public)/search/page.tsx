'use client';

import { useState, useEffect } from 'react';
import { Search as SearchIcon, X } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import PostCard from '@/components/blog/PostCard';
import { useDebounce } from '@/hooks/useDebounce';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (debouncedQuery.length >= 2) {
      searchPosts();
    } else {
      setResults([]);
    }
  }, [debouncedQuery]);

  const searchPosts = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(debouncedQuery)}`);
      const data = await res.json();
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Search</h1>
        <p className="text-gray-600 dark:text-gray-400">Find articles and posts</p>
      </div>

      <div className="max-w-2xl mx-auto mb-16">
        <div className="relative">
          <Input
            placeholder="Search articles..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            leftIcon={<SearchIcon className="h-5 w-5" />}
            rightIcon={query && (
              <X 
                className="h-5 w-5 cursor-pointer hover:text-gray-600" 
                onClick={() => setQuery('')} 
              />
            )}
            className="text-lg py-6"
          />
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-gray-500">Searching...</div>
      ) : results.length > 0 ? (
        <div className="space-y-8">
          <p className="font-medium text-gray-700">Found {results.length} results for "{debouncedQuery}"</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {results.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      ) : debouncedQuery.length >= 2 ? (
        <div className="text-center py-20">
          <SearchIcon className="h-16 w-16 text-gray-200 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2">No results found</h3>
          <p className="text-gray-500">We couldn't find any posts matching "{debouncedQuery}"</p>
        </div>
      ) : (
        <div className="text-center py-20 text-gray-400">
          Type at least 2 characters to start searching...
        </div>
      )}
    </div>
  );
}
