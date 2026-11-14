'use client';

import React, { useState, useEffect } from 'react';
import {
  Briefcase,
  Search,
  Download,
  Eye,
  FileText,
  Calendar,
  Phone,
  Mail,
  X,
  History,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Clock,
  UserCheck
} from 'lucide-react';
import { apiRequest, getStoredTokens, API_BASE_URL } from '../../lib/api';

const STATUS_OPTIONS = [
  'ALL',
  'NEW',
  'UNDER_REVIEW',
  'SHORTLISTED',
  'INTERVIEW_SCHEDULED',
  'SELECTED',
  'REJECTED',
];

const STATUS_BADGES = {
  NEW: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  UNDER_REVIEW: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  SHORTLISTED: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
  INTERVIEW_SCHEDULED: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  SELECTED: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  REJECTED: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
};

export default function AdminApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Detail Modal
  const [selectedApp, setSelectedApp] = useState(null);
  const [isDetailLoading, setIsDetailLoading] = useState(false);
  const [statusUpdate, setStatusUpdate] = useState({ status: '', reason: '', interviewDate: '' });
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [newNote, setNewNote] = useState('');
  const [isAddingNote, setIsAddingNote] = useState(false);

  useEffect(() => {
    fetchApplications();
  }, [page, selectedStatus]);

  const fetchApplications = async () => {
    setIsLoading(true);
    try {
      let query = `?page=${page}&limit=15`;
      if (selectedStatus !== 'ALL') query += `&status=${selectedStatus}`;
      if (search.trim()) query += `&search=${encodeURIComponent(search.trim())}`;

      const data = await apiRequest(`/admin/applications${query}`);
      setApplications(data.items || []);
      setTotal(data.total || 0);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      console.error('Error fetching applications:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchApplications();
  };

  const openDetailModal = async (id) => {
    setIsDetailLoading(true);
    try {
      const data = await apiRequest(`/admin/applications/${id}`);
      setSelectedApp(data);
      setStatusUpdate({ status: data.status, reason: '', interviewDate: data.interviewDate || '' });
    } catch (err) {
      alert('Failed to load application: ' + err.message);
    } finally {
      setIsDetailLoading(false);
    }
  };

  const handleStatusSubmit = async (e) => {
    e.preventDefault();
    if (!selectedApp) return;
    setIsUpdatingStatus(true);

    try {
      const updated = await apiRequest(`/admin/applications/${selectedApp.id}`, {
        method: 'PATCH',
        body: JSON.stringify(statusUpdate),
      });

      // Refetch detail to get updated timeline
      const fresh = await apiRequest(`/admin/applications/${selectedApp.id}`);
      setSelectedApp(fresh);

      setApplications((prev) =>
        prev.map((a) => (a.id === selectedApp.id ? { ...a, status: updated.status } : a))
      );
    } catch (err) {
      alert('Failed to update status: ' + err.message);
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!newNote.trim() || !selectedApp) return;
    setIsAddingNote(true);

    try {
      const note = await apiRequest(`/admin/applications/${selectedApp.id}/notes`, {
        method: 'POST',
        body: JSON.stringify({ note: newNote.trim() }),
      });

      setSelectedApp((prev) => ({
        ...prev,
        notes: [note, ...(prev.notes || [])],
      }));
      setNewNote('');
    } catch (err) {
      alert('Failed to add note: ' + err.message);
    } finally {
      setIsAddingNote(false);
    }
  };

  const handleDownloadResume = async (appId, candidateName) => {
    try {
      const { accessToken } = getStoredTokens();
      const res = await fetch(`${API_BASE_URL}/admin/applications/${appId}/resume`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });

      if (!res.ok) {
        throw new Error('Failed to download resume file');
      }

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${candidateName.replace(/\s+/g, '_')}_Resume.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      alert('Resume download error: ' + err.message);
    }
  };

  const handleExportCsv = async () => {
    try {
      const query = selectedStatus !== 'ALL' ? `?status=${selectedStatus}` : '';
      const csvData = await apiRequest(`/admin/applications/export${query}`);
      const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `emperor-applications-${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      alert('CSV export error: ' + err.message);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">Career Applications</h1>
          <p className="text-xs text-slate-400 mt-1">
            Review applicant profiles, securely download candidate CVs, and track hiring stages.
          </p>
        </div>

        <button
          onClick={handleExportCsv}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 transition-colors cursor-pointer shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Candidate CSV</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-[#0B0E14] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Status Pills */}
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {STATUS_OPTIONS.map((status) => (
            <button
              key={status}
              onClick={() => {
                setSelectedStatus(status);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                selectedStatus === status
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {status.replace('_', ' ')}
            </button>
          ))}
        </div>

        {/* Search input */}
        <form onSubmit={handleSearchSubmit} className="relative w-full md:w-72">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search candidate name, role, email..."
            className="w-full pl-9 pr-4 py-1.5 bg-[#121722] border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2 pointer-events-none" />
        </form>
      </div>

      {/* Applications Table */}
      <div className="bg-[#0B0E14] border border-white/10 rounded-2xl overflow-hidden">
        {isLoading ? (
          <div className="py-20 text-center text-xs text-slate-500">
            Loading candidate applications...
          </div>
        ) : applications.length === 0 ? (
          <div className="py-16 text-center text-xs text-slate-500">
            No applications match your selected filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 font-semibold uppercase tracking-wider text-[11px] bg-white/[0.02]">
                  <th className="py-3.5 px-4">Candidate</th>
                  <th className="py-3.5 px-4">Position</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Submitted</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {applications.map((app) => (
                  <tr key={app.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-white">{app.fullName}</p>
                      <p className="text-slate-400 text-[11px] mt-0.5">{app.email}</p>
                      <p className="text-slate-500 text-[10px]">{app.phone}</p>
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="text-slate-200 font-medium">{app.roleTitle || app.job?.title || 'General Inbound'}</p>
                      <p className="text-slate-500 text-[11px] mt-0.5">Currently Working: {app.currentlyWorking || 'Yes'}</p>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`inline-block px-2.5 py-1 rounded-full border text-[10px] font-semibold ${STATUS_BADGES[app.status] || ''}`}>
                        {app.status.replace('_', ' ')}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-slate-400 text-[11px]">
                      {new Date(app.createdAt).toLocaleDateString()}
                    </td>

                    <td className="py-3.5 px-4 text-right space-x-2">
                      <button
                        onClick={() => handleDownloadResume(app.id, app.fullName)}
                        className="p-1.5 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 transition-colors cursor-pointer"
                        title="Download Candidate Resume"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => openDetailModal(app.id)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                        title="Review Application & History"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Footer */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
            <span>Showing page {page} of {totalPages} ({total} applicants)</span>
            <div className="flex gap-1.5">
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              >
                Previous
              </button>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Application Detail Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-3xl bg-[#0B0E14] border border-white/10 rounded-2xl p-6 max-h-[90vh] overflow-y-auto space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div>
                <h2 className="text-lg font-bold text-white">{selectedApp.fullName}</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Applied for <span className="text-indigo-400 font-semibold">{selectedApp.roleTitle}</span> on {new Date(selectedApp.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                onClick={() => setSelectedApp(null)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Candidate Contacts & Verified Resume */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-[#121722] border border-white/5 text-xs">
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-semibold">Email & Phone</span>
                <p className="text-slate-200 mt-0.5 font-medium">{selectedApp.email}</p>
                <p className="text-slate-400 text-[11px]">{selectedApp.phone}</p>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-semibold">Portfolio / Profile</span>
                {selectedApp.portfolioUrl ? (
                  <a
                    href={selectedApp.portfolioUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-400 hover:underline mt-0.5 inline-flex items-center gap-1 font-medium"
                  >
                    <span>View Profile</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-slate-500 mt-0.5 block">Not provided</span>
                )}
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-semibold mb-1">Resume File</span>
                <button
                  onClick={() => handleDownloadResume(selectedApp.id, selectedApp.fullName)}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-[11px] flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download CV</span>
                </button>
              </div>
            </div>

            {/* Message / Cover Letter */}
            {selectedApp.message && (
              <div>
                <span className="text-slate-400 block text-xs font-semibold mb-2">Candidate Statement</span>
                <div className="p-4 rounded-xl bg-[#121722] border border-white/5 text-xs text-slate-200 leading-relaxed whitespace-pre-wrap">
                  {selectedApp.message}
                </div>
              </div>
            )}

            {/* Status Change Form */}
            <div className="p-4 rounded-xl bg-[#121722] border border-white/5 space-y-3">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Update Recruitment Stage
              </h3>
              <form onSubmit={handleStatusSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] text-slate-400 uppercase font-semibold mb-1">Status</label>
                  <select
                    value={statusUpdate.status}
                    onChange={(e) => setStatusUpdate({ ...statusUpdate, status: e.target.value })}
                    className="w-full px-3 py-1.5 bg-[#0B0E14] border border-white/10 rounded-lg text-xs text-white focus:outline-none"
                  >
                    <option value="NEW">NEW</option>
                    <option value="UNDER_REVIEW">UNDER REVIEW</option>
                    <option value="SHORTLISTED">SHORTLISTED</option>
                    <option value="INTERVIEW_SCHEDULED">INTERVIEW SCHEDULED</option>
                    <option value="SELECTED">SELECTED</option>
                    <option value="REJECTED">REJECTED</option>
                    <option value="WITHDRAWN">WITHDRAWN</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] text-slate-400 uppercase font-semibold mb-1">Reason / Note</label>
                  <input
                    type="text"
                    value={statusUpdate.reason}
                    onChange={(e) => setStatusUpdate({ ...statusUpdate, reason: e.target.value })}
                    placeholder="e.g. Cleared technical assessment"
                    className="w-full px-3 py-1.5 bg-[#0B0E14] border border-white/10 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none"
                  />
                </div>

                <div className="flex items-end">
                  <button
                    type="submit"
                    disabled={isUpdatingStatus}
                    className="w-full py-1.5 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold disabled:opacity-50 cursor-pointer"
                  >
                    {isUpdatingStatus ? 'Saving...' : 'Record Status'}
                  </button>
                </div>
              </form>
            </div>

            {/* Status History Timeline */}
            <div className="pt-2 border-t border-white/10 space-y-3">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <History className="w-3.5 h-3.5 text-indigo-400" />
                <span>Recruitment Audit Timeline</span>
              </h3>
              <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                {selectedApp.history?.map((h) => (
                  <div key={h.id} className="p-2.5 rounded-lg bg-[#121722] border border-white/5 text-[11px] flex items-center justify-between">
                    <div>
                      <span className="font-semibold text-slate-200">{h.toStatus.replace('_', ' ')}</span>
                      {h.reason && <span className="text-slate-400 ml-2">— {h.reason}</span>}
                    </div>
                    <span className="text-slate-500 text-[10px]">
                      {new Date(h.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Private Interview Notes */}
            <div className="pt-2 border-t border-white/10 space-y-3">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Interview Team Notes ({selectedApp.notes?.length || 0})
              </h3>
              <form onSubmit={handleAddNote} className="flex gap-2">
                <input
                  type="text"
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Add private evaluation notes..."
                  className="flex-1 px-3 py-2 bg-[#121722] border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  disabled={isAddingNote || !newNote.trim()}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold disabled:opacity-50 cursor-pointer shrink-0"
                >
                  {isAddingNote ? 'Saving...' : 'Add Note'}
                </button>
              </form>

              <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                {selectedApp.notes?.length === 0 ? (
                  <p className="text-[11px] text-slate-500 italic">No notes recorded yet.</p>
                ) : (
                  selectedApp.notes?.map((n) => (
                    <div key={n.id} className="p-2.5 rounded-lg bg-[#121722] border border-white/5 text-xs">
                      <p className="text-slate-200">{n.note}</p>
                      <p className="text-[10px] text-slate-500 mt-1 flex items-center gap-2">
                        <span>{n.author?.name || 'Recruiter'}</span>
                        <span>•</span>
                        <span>{new Date(n.createdAt).toLocaleString()}</span>
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
