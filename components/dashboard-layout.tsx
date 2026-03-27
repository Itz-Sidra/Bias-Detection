'use client';

import { useState, ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { useAuthActions } from '@/lib/auth-hooks';

export function DashboardLayout({ children }: { children: ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { user } = useAuth();
  const { logout } = useAuthActions();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logout();
      router.push('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: '📊' },
    { href: '/dashboard/upload', label: 'Upload Dataset', icon: '📤' },
    { href: '/dashboard/analysis', label: 'Analysis', icon: '🔍' },
    { href: '/dashboard/reports', label: 'Reports', icon: '📋' },
    { href: '/dashboard/settings', label: 'Settings', icon: '⚙️' },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside
        className={`fixed md:static left-0 top-0 h-screen bg-primary-800 text-white transition-all duration-300 z-40 ${
          isSidebarOpen ? 'w-64' : 'w-0 md:w-20'
        } overflow-hidden`}
      >
        <div className="h-full flex flex-col p-6">
          {/* Logo */}
          <Link href="/dashboard" className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-full bg-accent-500 flex items-center justify-center font-bold text-lg text-primary-800 flex-shrink-0">
              F
            </div>
            {isSidebarOpen && <span className="font-bold text-lg">FairTrust</span>}
          </Link>

          {/* Nav Items */}
          <nav className="flex-1 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors"
              >
                <span className="text-lg">{item.icon}</span>
                {isSidebarOpen && <span>{item.label}</span>}
              </Link>
            ))}
          </nav>

          {/* User Profile */}
          <div className="border-t border-primary-600 pt-6">
            <div className={`flex items-center gap-3 ${isSidebarOpen ? 'mb-4' : 'justify-center mb-4'}`}>
              <div className="w-8 h-8 rounded-full bg-accent-500 flex items-center justify-center text-primary-800 font-bold text-sm flex-shrink-0">
                {user?.email?.[0].toUpperCase()}
              </div>
              {isSidebarOpen && (
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium truncate">{user?.displayName || 'User'}</p>
                  <p className="text-xs text-gray-300 truncate">{user?.email}</p>
                </div>
              )}
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-xs font-medium bg-primary-700 hover:bg-primary-600 transition-colors"
            >
              <span>🚪</span>
              {isSidebarOpen && <span>Logout</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-border px-6 py-4 flex items-center justify-between sticky top-0 z-30">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="md:hidden p-2 hover:bg-primary-50 rounded-lg transition-colors"
          >
            {isSidebarOpen ? '✕' : '☰'}
          </button>

          <h1 className="text-2xl font-bold text-primary-800 flex-1 text-center md:text-left">Dashboard</h1>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-primary-50 rounded-lg transition-colors" title="Notifications">
              🔔
            </button>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="md:hidden p-2 hover:bg-primary-50 rounded-lg transition-colors"
            >
              👤
            </button>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 md:hidden z-30"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}
