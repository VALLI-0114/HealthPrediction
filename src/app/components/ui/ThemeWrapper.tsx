import { ReactNode } from 'react';

interface ThemeWrapperProps {
  isDark: boolean;
  children: ReactNode;
  className?: string;
}

export function ThemeWrapper({ isDark, children, className = '' }: ThemeWrapperProps) {
  return (
    <div className={`rounded-xl shadow-lg p-6 transition-all ${
      isDark 
        ? 'bg-gray-800 border border-purple-500/30' 
        : 'bg-white border border-purple-200'
    } ${className}`}>
      {children}
    </div>
  );
}

export function ThemeText({ isDark, children, variant = 'body', className = '' }: {
  isDark: boolean;
  children: ReactNode;
  variant?: 'h1' | 'h2' | 'h3' | 'body' | 'label' | 'muted';
  className?: string;
}) {
  const baseClasses = {
    h1: isDark ? 'text-white text-2xl' : 'text-gray-900 text-2xl',
    h2: isDark ? 'text-white text-xl' : 'text-gray-900 text-xl',
    h3: isDark ? 'text-white' : 'text-gray-900',
    body: isDark ? 'text-gray-200' : 'text-gray-800',
    label: isDark ? 'text-gray-300' : 'text-gray-700',
    muted: isDark ? 'text-gray-400' : 'text-gray-600',
  };

  return <span className={`${baseClasses[variant]} ${className}`}>{children}</span>;
}

export function ThemeInput({ isDark, ...props }: any) {
  return (
    <input
      {...props}
      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
        isDark 
          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
          : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
      } ${props.className || ''}`}
    />
  );
}

export function ThemeSelect({ isDark, children, ...props }: any) {
  return (
    <select
      {...props}
      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
        isDark 
          ? 'bg-gray-700 border-gray-600 text-white' 
          : 'bg-white border-gray-300 text-gray-900'
      } ${props.className || ''}`}
    >
      {children}
    </select>
  );
}
