'use client';

import React, { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  MessageSquare,
  Briefcase,
  FolderGit2,
  BookOpen,
  Image as ImageIcon,
  Sliders,
  Users,
  ShieldAlert,
  Settings as SettingsIcon,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Shield,
  FileSpreadsheet,
  ChevronRight,
  UserCheck
} from 'lucide-react';
import { getStoredTokens, getStoredUser, clearStoredAuth, apiRequest } from '../lib/api';

const NAV_ITEMS = [
  {
    title: 'Dashboard',
    href: '/admin',
    icon: LayoutDashboard,
    roles: ['SUPER_ADMIN', 'CONTENT_MANAGER', 'RECRUITMENT_MANAGER', 'ENQUIRY_MANAGER'],
  },
  {
    title: 'Contact Enquiries',
    href: '/admin/enquiries',
    icon: MessageSquare,
    roles: ['SUPER_ADMIN', 'ENQUIRY_MANAGER'],
  },
  {
    title: 'Career Applications',
    href: '/admin/applications',
    icon: Briefcase,
    roles: ['SUPER_ADMIN', 'RECRUITMENT_MANAGER'],
  },
  {
    title: 'Job Openings',
    href: '/admin/jobs',
    icon: FileSpreadsheet,
    roles: ['SUPER_ADMIN', 'RECRUITMENT_MANAGER'],
  },
  {
    title: 'Portfolio / Projects',
    href: '/admin/portfolio',
    icon: FolderGit2,
    roles: ['SUPER_ADMIN', 'CONTENT_MANAGER'],
  },
  {
    title: 'Blog & Insights',
    href: '/admin/blog',
    icon: BookOpen,
    roles: ['SUPER_ADMIN', 'CONTENT_MANAGER'],
  },
  {
    title: 'Media Library',
    href: '/admin/media',
    icon: ImageIcon,
    roles: ['SUPER_ADMIN', 'CONTENT_MANAGER'],
  },
  {
    title: 'Website Content',
    href: '/admin/content',
    icon: Sliders,
    roles: ['SUPER_ADMIN', 'CONTENT_MANAGER'],
  },
  {
    title: 'Admin Users & Roles',
    href: '/admin/users',
    icon: Users,
    roles: ['SUPER_ADMIN'],
  },
  {
    title: 'Activity Audit Log',
    href: '/admin/audit-logs',
    icon: ShieldAlert,
    roles: ['SUPER_ADMIN'],
  },
  {
    title: 'Settings',
    href: '/admin/settings',
    icon: SettingsIcon,
    roles: ['SUPER_ADMIN'],
  },
];

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const cleanPath = pathname?.replace(/\/+$/, '') || '';
  const isAuthPage = cleanPath === '/admin/login' || 
                     cleanPath === '/admin/forgot-password' || 
                     cleanPath === '/admin/reset-password';

  useEffect(() => {
    if (isAuthPage) {
      setIsCheckingAuth(false);
      return;
    }

    const { accessToken } = getStoredTokens();
    const storedUser = getStoredUser();

    if (!accessToken) {
      router.push('/admin/login');
      return;
    }

    if (storedUser) {
      setCurrentUser(storedUser);
      setIsCheckingAuth(false);
    }

    // Verify session with backend
    apiRequest('/auth/me')
      .then((user) => {
        setCurrentUser(user);
        setIsCheckingAuth(false);
      })
      .catch(() => {
        clearStoredAuth();
        router.push('/admin/login');
      });
  }, [pathname, isAuthPage, router]);

  const handleLogout = async () => {
    try {
      const { refreshToken } = getStoredTokens();
      await apiRequest('/auth/logout', {
        method: 'POST',
        body: JSON.stringify({ refreshToken }),
      });
    } catch (e) {
      console.warn('Logout notification error:', e);
    } finally {
      clearStoredAuth();
      router.push('/admin/login');
    }
  };

  if (isAuthPage) {
    return <>{children}</>;
  }

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-[#06070A] flex flex-col items-center justify-center text-slate-600">
        <div className="w-10 h-10 rounded-full border-2 border-indigo-500/20 border-t-indigo-500 animate-spin mb-3" />
        <p className="text-xs uppercase tracking-widest font-semibold text-slate-500">
          Verifying Administrator Session...
        </p>
      </div>
    );
  }

  const userRole = currentUser?.role || 'CONTENT_MANAGER';
  const visibleNav = NAV_ITEMS.filter((item) => item.roles.includes(userRole));

  const roleBadgeColors = {
    SUPER_ADMIN: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    CONTENT_MANAGER: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    RECRUITMENT_MANAGER: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    ENQUIRY_MANAGER: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  };

  const roleLabels = {
    SUPER_ADMIN: 'Super Admin',
    CONTENT_MANAGER: 'Content Manager',
    RECRUITMENT_MANAGER: 'Recruitment Manager',
    ENQUIRY_MANAGER: 'Enquiry Manager',
  };

  return (
    <div className="min-h-screen bg-[#06070A] text-slate-100 flex flex-col lg:flex-row selection:bg-indigo-500/30 selection:text-slate-900">
      {/* Mobile Top Bar */}
      <div className="lg:hidden flex items-center justify-between p-4 bg-white text-slate-900 border-b border-slate-200 sticky top-0 z-50">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-slate-900 text-white/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold text-sm">
            E
          </div>
          <span className="font-bold text-sm text-slate-900">Emperor Admin</span>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-lg bg-white/5 border border-slate-200 text-slate-700"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-white text-slate-900 border-r border-slate-200 flex flex-col z-40 transition-transform duration-200 ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500/30 to-violet-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shadow-md shadow-indigo-950/40">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <span className="text-sm font-extrabold tracking-tight text-slate-900 block">
                Emperor Admin
              </span>
              <span className="text-[10px] text-slate-600 block font-mono">
                Production CMS v1.0
              </span>
            </div>
          </Link>
        </div>

        {/* User Role Card */}
        <div className="p-4 mx-3 my-3 rounded-xl bg-slate-50 border border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-slate-700 font-semibold text-xs shrink-0">
              {currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : 'A'}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-slate-900 truncate">
                {currentUser?.name || 'Administrator'}
              </p>
              <span
                className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full border mt-1 ${
                  roleBadgeColors[userRole] || 'bg-white/10 text-slate-700'
                }`}
              >
                {roleLabels[userRole] || userRole}
              </span>
            </div>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
          {visibleNav.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600/90 to-violet-600/90 text-slate-900 shadow-md shadow-indigo-600/20'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/5'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-slate-900' : 'text-slate-600'}`} />
                <span className="truncate">{item.title}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer Actions */}
        <div className="p-3 border-t border-slate-200 space-y-1.5 bg-[#090C12]">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between w-full px-3 py-2 rounded-xl text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-white/5 transition-colors"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View Public Website</span>
            </span>
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-xs font-medium text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="hidden lg:flex items-center justify-between px-8 py-4 bg-[#090C12]/80 border-b border-slate-200 backdrop-blur-md sticky top-0 z-30">
          <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
            <span>Admin</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-slate-900 capitalize">
              {pathname === '/admin' ? 'Dashboard' : pathname.replace('/admin/', '').replace('-', ' ')}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>API Gateway Connected (Port 4000)</span>
            </div>

            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-slate-200 text-xs text-slate-700 hover:text-slate-900 transition-colors"
            >
              <span>emperorsmartsolutions.com</span>
              <ExternalLink className="w-3 h-3 text-slate-600" />
            </Link>
          </div>
        </header>

        {/* Page Content Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
