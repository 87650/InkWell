'use client';

import Link from 'next/link';
import { Search, Menu, LayoutDashboard } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useSession } from 'next-auth/react';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const { data: session } = useSession();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md dark:bg-slate-950/80 dark:border-gray-800 transition-colors">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold">🖊 InkWell</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <Link href="/blog" className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400">Blog</Link>
            <Link href="/tags" className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400">Tags</Link>
            <Link href="/about" className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400">About</Link>
          </nav>
        </div>
        <div className="flex items-center space-x-1 md:space-x-4">
          {session && (
            <Link href="/admin">
              <Button variant="ghost" size="sm" className="gap-2 text-indigo-600 dark:text-indigo-400">
                <LayoutDashboard className="h-4 w-4" />
                <span className="hidden sm:inline">Admin</span>
              </Button>
            </Link>
          )}
          <Link href="/search">
            <Button variant="ghost" size="sm">
              <Search className="h-5 w-5" />
            </Button>
          </Link>
          
          <ThemeToggle />

          <Button variant="ghost" size="sm" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
