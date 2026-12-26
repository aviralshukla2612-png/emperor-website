'use client';

import React, { useState, useEffect } from 'react';
import {
  MessageSquare,
  Search,
  Filter,
  Download,
  Eye,
  Trash2,
  Calendar,
  Phone,
  Mail,
  X,
  Plus,
  CheckCircle2,
  AlertCircle,
  FileText,
  Clock
} from 'lucide-react';
import { apiRequest } from '../../lib/api';

const STATUS_OPTIONS = ['ALL', 'NEW', 'CONTACTED', 'QUALIFIED', 'CONVERTED', 'CLOSED'];

const STATUS_BADGES = {
  NEW: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  CONTACTED: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
  QUALIFIED: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  CONVERTED: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
  CLOSED: 'bg-slate-500/10 text-slate-600 border-slate-500/20',
};

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [isLoading, setIsLoading] = useState(true);

  // Selected enquiry for detail modal
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [isDetailLoading, setIsDetailLoading] = useState(false);
  const [newNote, setNewNote] = useState('');
  const [isAddingNote, setIsAddingNote] = useState(false);

  useEffect(() => {
    fetchEnquiries();
  }, [page, selectedStatus]);

  const fetchEnquiries = async () => {
    setIsLoading(true);
    try {
      let query = `?page=${page}&limit=15`;
      if (selectedStatus !== 'ALL') query += `&status=${selectedStatus}`;
      if (search.trim()) query += `&search=${encodeURIComponent(search.trim())}`;

      const data = await apiRequest(`/admin/enquiries${query}`);
      setEnquiries(data.items || []);
      setTotal(data.total || 0);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      console.error('Error fetching enquiries:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchEnquiries();
  };

  const openDetailModal = async (id) => {
    setIsDetailLoading(true);
    try {
      const data = await apiRequest(`/admin/enquiries/${id}`);
      setSelectedEnquiry(data);
    } catch (err) {
      alert('Failed to load enquiry details: ' + err.message);
    } finally {
      setIsDetailLoading(false);
    }
  };

  const handleStatusChange = async (enquiryId, newStatus) => {
    try {
      await apiRequest(`/admin/enquiries/${enquiryId}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: newStatus }),
      });

      // Update state locally
      setEnquiries((prev) =>
        prev.map((e) => (e.id === enquiryId ? { ...e, status: newStatus } : e))
      );
      if (selectedEnquiry && selectedEnquiry.id === enquiryId) {
        setSelectedEnquiry((prev) => ({ ...prev, status: newStatus }));
      }
    } catch (err) {
      alert('Failed to update status: ' + err.message);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!newNote.trim() || !selectedEnquiry) return;
    setIsAddingNote(true);

    try {
      const note = await apiRequest(`/admin/enquiries/${selectedEnquiry.id}/notes`, {
        method: 'POST',
        body: JSON.stringify({ note: newNote.trim() }),
      });

      setSelectedEnquiry((prev) => ({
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

  const handleExportCsv = async () => {
    try {
      const query = selectedStatus !== 'ALL' ? `?status=${selectedStatus}` : '';
      const csvData = await apiRequest(`/admin/enquiries/export${query}`);
      const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `emperor-enquiries-${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      alert('CSV export error: ' + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to permanently delete this contact enquiry?')) return;
    try {
      await apiRequest(`/admin/enquiries/${id}`, { method: 'DELETE' });
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
      if (selectedEnquiry?.id === id) setSelectedEnquiry(null);
    } catch (err) {
      alert('Failed to delete enquiry: ' + err.message);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">Contact Enquiries</h1>
          <p className="text-xs text-slate-600 mt-1">
            Manage incoming sales leads, client briefs, and follow-up notes.
          </p>
        </div>

        <button
          onClick={handleExportCsv}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-slate-200 text-xs font-semibold text-slate-200 transition-colors cursor-pointer shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Authorized CSV</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-white text-slate-900 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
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
                  ? 'bg-slate-900 text-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/5'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Search input */}
        <form onSubmit={handleSearchSubmit} className="relative w-full md:w-72">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, phone..."
            className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2 pointer-events-none" />
        </form>
      </div>

      {/* Enquiries Table */}
      <div className="bg-white text-slate-900 border border-slate-200 rounded-2xl overflow-hidden">
        {isLoading ? (
          <div className="py-20 text-center text-xs text-slate-500">
            Loading enquiries...
          </div>
        ) : enquiries.length === 0 ? (
          <div className="py-16 text-center text-xs text-slate-500">
            No contact enquiries match your selected filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-600 font-semibold uppercase tracking-wider text-[11px] bg-white/[0.02]">
                  <th className="py-3.5 px-4">Contact</th>
                  <th className="py-3.5 px-4">Service & Budget</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {enquiries.map((enq) => (
                  <tr key={enq.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-slate-900">{enq.fullName}</p>
                      <p className="text-slate-600 text-[11px] mt-0.5">{enq.email}</p>
                      <p className="text-slate-500 text-[10px]">{enq.countryCode} {enq.phone}</p>
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="text-slate-700 font-medium">{enq.service || 'General Inbound'}</p>
                      <p className="text-slate-500 text-[11px] mt-0.5">{enq.budget || enq.customBudget || 'Unspecified'}</p>
                    </td>

                    <td className="py-3.5 px-4">
                      <select
                        value={enq.status}
                        onChange={(e) => handleStatusChange(enq.id, e.target.value)}
                        className={`text-[11px] font-semibold px-2 py-1 rounded-lg border bg-slate-50 cursor-pointer focus:outline-none ${STATUS_BADGES[enq.status] || ''}`}
                      >
                        <option value="NEW">NEW</option>
                        <option value="CONTACTED">CONTACTED</option>
                        <option value="QUALIFIED">QUALIFIED</option>
                        <option value="CONVERTED">CONVERTED</option>
                        <option value="CLOSED">CLOSED</option>
                      </select>
                    </td>

                    <td className="py-3.5 px-4 text-slate-600 text-[11px]">
                      {new Date(enq.createdAt).toLocaleDateString()}
                    </td>

                    <td className="py-3.5 px-4 text-right space-x-2">
                      <button
                        onClick={() => openDetailModal(enq.id)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-700 hover:text-slate-900 transition-colors cursor-pointer"
                        title="View Enquiry & Notes"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(enq.id)}
                        className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors cursor-pointer"
                        title="Delete Enquiry"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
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
          <div className="p-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
            <span>Showing page {page} of {totalPages} ({total} total enquiries)</span>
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

      {/* Enquiry Detail Slide-Over / Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-white text-slate-900 border border-slate-200 rounded-2xl p-6 max-h-[90vh] overflow-y-auto space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div>
                <h2 className="text-lg font-bold text-slate-900">{selectedEnquiry.fullName}</h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Submitted via {selectedEnquiry.sourcePage || '/contact'} on {new Date(selectedEnquiry.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Contact & Status Banner */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-semibold">Email</span>
                <a href={`mailto:${selectedEnquiry.email}`} className="text-indigo-400 hover:underline font-medium">
                  {selectedEnquiry.email}
                </a>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-semibold">Phone</span>
                <a href={`tel:${selectedEnquiry.phone}`} className="text-slate-200 hover:underline font-medium">
                  {selectedEnquiry.countryCode} {selectedEnquiry.phone}
                </a>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-semibold">Status</span>
                <select
                  value={selectedEnquiry.status}
                  onChange={(e) => handleStatusChange(selectedEnquiry.id, e.target.value)}
                  className={`mt-0.5 text-[11px] font-semibold px-2 py-0.5 rounded border bg-white text-slate-900 cursor-pointer ${STATUS_BADGES[selectedEnquiry.status] || ''}`}
                >
                  <option value="NEW">NEW</option>
                  <option value="CONTACTED">CONTACTED</option>
                  <option value="QUALIFIED">QUALIFIED</option>
                  <option value="CONVERTED">CONVERTED</option>
                  <option value="CLOSED">CLOSED</option>
                </select>
              </div>
            </div>

            {/* Scope & Budget Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block text-[10px] uppercase font-semibold">Service Category</span>
                <span className="text-slate-900 font-medium mt-1 block">{selectedEnquiry.service || 'Not specified'}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block text-[10px] uppercase font-semibold">Budget Allocation</span>
                <span className="text-slate-900 font-medium mt-1 block">{selectedEnquiry.budget || selectedEnquiry.customBudget || 'Not specified'}</span>
              </div>
            </div>

            {/* Message Box */}
            <div>
              <span className="text-slate-600 block text-xs font-semibold mb-2">Client Brief / Message</span>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-200 leading-relaxed whitespace-pre-wrap">
                {selectedEnquiry.message}
              </div>
            </div>

            {/* Internal Team Notes */}
            <div className="pt-4 border-t border-slate-200 space-y-4">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Internal Follow-Up Notes ({selectedEnquiry.notes?.length || 0})
              </h3>

              <form onSubmit={handleAddNote} className="flex gap-2">
                <input
                  type="text"
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Add private note (e.g. Called client, scheduled discovery call)..."
                  className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  disabled={isAddingNote || !newNote.trim()}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-indigo-500 text-slate-900 text-xs font-semibold disabled:opacity-50 transition-colors cursor-pointer shrink-0"
                >
                  {isAddingNote ? 'Saving...' : 'Add Note'}
                </button>
              </form>

              <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                {selectedEnquiry.notes?.length === 0 ? (
                  <p className="text-[11px] text-slate-500 italic">No internal notes added yet.</p>
                ) : (
                  selectedEnquiry.notes?.map((n) => (
                    <div key={n.id} className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                      <p className="text-slate-200">{n.note}</p>
                      <p className="text-[10px] text-slate-500 mt-1 flex items-center gap-2">
                        <span>{n.author?.name || 'Administrator'}</span>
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
