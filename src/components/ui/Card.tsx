import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  variant?: 'default' | 'outlined' | 'elevated';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hoverable?: boolean;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Card = ({ variant = 'default', padding = 'md', hoverable, children, className, onClick }: CardProps) => {
  const paddings = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  const variants = {
    default: 'bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700',
    outlined: 'bg-transparent border border-gray-300 dark:border-slate-700',
    elevated: 'bg-white dark:bg-slate-800 shadow-md',
  };

  return (
    <div
      className={cn(
        'rounded-lg overflow-hidden transition-shadow',
        variants[variant],
        paddings[padding],
        hoverable && 'hover:shadow-lg cursor-pointer',
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
};
