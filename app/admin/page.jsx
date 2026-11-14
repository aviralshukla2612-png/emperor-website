'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  MessageSquare,
  Briefcase,
  BookOpen,
  FolderGit2,
  Clock,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  FileSpreadsheet,
  Users
} from 'lucide-react';
import { apiRequest } from '../lib/api';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setIsLoading(true);
    try {
      const data = await apiRequest('/admin/dashboard/stats');
      setStats(data);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard metrics');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-400">
        <div className="w-8 h-8 rounded-full border-2 border-indigo-500/20 border-t-indigo-500 animate-spin mb-3" />
        <p className="text-xs font-mono uppercase tracking-wider text-slate-500">
          Calculating Real-Time Database Metrics...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center justify-between">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          <span>{error}</span>
        </div>
        <button
          onClick={fetchStats}
          className="px-3 py-1 rounded bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  const { enquiries, applications, blog, portfolio, jobs, recentEnquiries, recentApplications, recentActivities } = stats;

  const enquiryStatusColors = {
    NEW: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    CONTACTED: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    QUALIFIED: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    CONVERTED: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
    CLOSED: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
  };

  const appStatusColors = {
    NEW: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    UNDER_REVIEW: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    SHORTLISTED: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    INTERVIEW_SCHEDULED: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    SELECTED: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    REJECTED: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    WITHDRAWN: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
  };

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
          System Overview & Live Operations
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-slate-400">
          Real-time metrics derived directly from the PostgreSQL production database.
        </p>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Enquiries Card */}
        <Link
          href="/admin/enquiries"
          className="p-5 rounded-2xl bg-[#0B0E14] border border-white/10 hover:border-indigo-500/40 transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Contact Enquiries
            </span>
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 group-hover:scale-105 transition-transform">
              <MessageSquare className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white tracking-tight">
              {enquiries.total}
            </span>
            {enquiries.new > 0 && (
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                {enquiries.new} New
              </span>
            )}
          </div>
          <p className="mt-2 text-xs text-slate-400 flex items-center justify-between">
            <span>{enquiries.byStatus.CONVERTED} converted leads</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-indigo-400 transition-colors" />
          </p>
        </Link>

        {/* Careers Card */}
        <Link
          href="/admin/applications"
          className="p-5 rounded-2xl bg-[#0B0E14] border border-white/10 hover:border-indigo-500/40 transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Career Applications
            </span>
            <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400 group-hover:scale-105 transition-transform">
              <Briefcase className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white tracking-tight">
              {applications.total}
            </span>
            {applications.awaitingReview > 0 && (
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400">
                {applications.awaitingReview} Unreviewed
              </span>
            )}
          </div>
          <p className="mt-2 text-xs text-slate-400 flex items-center justify-between">
            <span>{jobs.active} active job openings</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-sky-400 transition-colors" />
          </p>
        </Link>

        {/* Blog Posts Card */}
        <Link
          href="/admin/blog"
          className="p-5 rounded-2xl bg-[#0B0E14] border border-white/10 hover:border-indigo-500/40 transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Blog & Insights
            </span>
            <div className="p-2 rounded-xl bg-violet-500/10 text-violet-400 group-hover:scale-105 transition-transform">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white tracking-tight">
              {blog.published}
            </span>
            <span className="text-[11px] font-medium text-slate-400">
              Published ({blog.drafts} Drafts)
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-400 flex items-center justify-between">
            <span>{blog.total} total articles</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-violet-400 transition-colors" />
          </p>
        </Link>

        {/* Portfolio Card */}
        <Link
          href="/admin/portfolio"
          className="p-5 rounded-2xl bg-[#0B0E14] border border-white/10 hover:border-indigo-500/40 transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Portfolio Projects
            </span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 group-hover:scale-105 transition-transform">
              <FolderGit2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white tracking-tight">
              {portfolio.published}
            </span>
            <span className="text-[11px] font-medium text-slate-400">
              Live Showcase
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-400 flex items-center justify-between">
            <span>{portfolio.total} managed projects</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400 transition-colors" />
          </p>
        </Link>
      </div>

      {/* Two Column Grid: Recent Inquiries & Recent Applications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Enquiries Box */}
        <div className="bg-[#0B0E14] border border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-white">Recent Contact Enquiries</h3>
                <p className="text-xs text-slate-400 mt-0.5">Submitted via public website contact forms</p>
              </div>
              <Link
                href="/admin/enquiries"
                className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold"
              >
                View All &rarr;
              </Link>
            </div>

            {recentEnquiries.length === 0 ? (
              <div className="text-center py-8 text-xs text-slate-500 border border-dashed border-white/10 rounded-xl">
                No contact enquiries received yet.
              </div>
            ) : (
              <div className="divide-y divide-white/5">
                {recentEnquiries.map((enq) => (
                  <div key={enq.id} className="py-3 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-semibold text-white">{enq.fullName}</p>
                      <p className="text-slate-400 mt-0.5">{enq.email} • {enq.phone}</p>
                    </div>
                    <div className="text-right">
                      <span className={`inline-block px-2 py-0.5 rounded-full border text-[10px] font-semibold ${enquiryStatusColors[enq.status] || ''}`}>
                        {enq.status}
                      </span>
                      <p className="text-[10px] text-slate-500 mt-1">
                        {new Date(enq.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Recent Applications Box */}
        <div className="bg-[#0B0E14] border border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-white">Recent Career Applications</h3>
                <p className="text-xs text-slate-400 mt-0.5">Submitted by job seekers with verified resumes</p>
              </div>
              <Link
                href="/admin/applications"
                className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold"
              >
                View All &rarr;
              </Link>
            </div>

            {recentApplications.length === 0 ? (
              <div className="text-center py-8 text-xs text-slate-500 border border-dashed border-white/10 rounded-xl">
                No career applications submitted yet.
              </div>
            ) : (
              <div className="divide-y divide-white/5">
                {recentApplications.map((app) => (
                  <div key={app.id} className="py-3 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-semibold text-white">{app.fullName}</p>
                      <p className="text-slate-400 mt-0.5">{app.roleTitle || 'General Application'}</p>
                    </div>
                    <div className="text-right">
                      <span className={`inline-block px-2 py-0.5 rounded-full border text-[10px] font-semibold ${appStatusColors[app.status] || ''}`}>
                        {app.status.replace('_', ' ')}
                      </span>
                      <p className="text-[10px] text-slate-500 mt-1">
                        {new Date(app.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Activity Audit Log Box */}
      <div className="bg-[#0B0E14] border border-white/10 rounded-2xl p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-white">Recent Administrative Activity</h3>
            <p className="text-xs text-slate-400 mt-0.5">Immutable audit trail of administrator operations</p>
          </div>
          <Link
            href="/admin/audit-logs"
            className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold"
          >
            Audit Log &rarr;
          </Link>
        </div>

        {recentActivities.length === 0 ? (
          <div className="text-center py-6 text-xs text-slate-500">
            No audit records logged yet.
          </div>
        ) : (
          <div className="divide-y divide-white/5">
            {recentActivities.map((act) => (
              <div key={act.id} className="py-2.5 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  <div>
                    <span className="font-semibold text-slate-200">{act.action}</span>
                    <span className="text-slate-500 mx-2">•</span>
                    <span className="text-slate-400">{act.entity} {act.entityId ? `(#${act.entityId.slice(0, 8)})` : ''}</span>
                  </div>
                </div>
                <div className="text-right text-[11px] text-slate-500">
                  <span>{act.user?.name || 'System'}</span>
                  <span className="mx-1.5">•</span>
                  <span>{new Date(act.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
