'use client';

import { Bell, Search, Settings, Globe, LayoutDashboard } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

interface AdminHeaderProps {
  user: any;
}

export default function AdminHeader({ user }: AdminHeaderProps) {
  return (
    <header className="h-16 border-b bg-white dark:bg-slate-900 dark:border-gray-800 flex items-center justify-between px-4 md:px-8 transition-colors">
      <div className="flex items-center gap-4">
        <Link href="/admin" className="md:hidden">
          <span className="font-bold">🖊 InkWell</span>
        </Link>
        <div className="hidden md:flex items-center bg-gray-100 dark:bg-slate-800 rounded-lg px-3 py-1.5 w-64 lg:w-96">
          <Search className="h-4 w-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search admin..." 
            className="bg-transparent border-none focus:ring-0 text-sm ml-2 w-full outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <Link href="/" title="View Public Site">
          <Button variant="ghost" size="sm" className="gap-2 text-gray-600 dark:text-gray-400">
            <Globe className="h-5 w-5" />
            <span className="hidden sm:inline">View Site</span>
          </Button>
        </Link>
        
        <ThemeToggle />

        <div className="flex items-center gap-3 pl-2 md:pl-4 border-l dark:border-gray-800">
          <div className="text-right hidden lg:block">
            <p className="text-sm font-medium">{user?.name || 'Admin'}</p>
            <p className="text-xs text-gray-500">{user?.email}</p>
          </div>
          <div className="h-8 w-8 md:h-10 md:w-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold">
            {user?.name?.[0] || 'A'}
          </div>
        </div>
      </div>
    </header>
  );
}