'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  FolderGit2,
  Plus,
  Edit2,
  Trash2,
  Star,
  CheckCircle2,
  AlertCircle,
  X,
  ExternalLink,
  Layers,
  Search,
  Upload,
  Image as ImageIcon
} from 'lucide-react';
import { apiRequest } from '../../lib/api';

const STATUS_BADGES = {
  PUBLISHED: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  DRAFT: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
  ARCHIVED: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
};

export default function AdminPortfolioPage() {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [search, setSearch] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    clientName: '',
    industry: 'Healthcare & Life Sciences',
    shortDescription: '',
    overview: '',
    services: 'Custom Software Engineering, AI Solutions',
    technologies: 'Python, Next.js, PostgreSQL',
    coverImage: '/images/solutions/healthcare_solution.jpg',
    projectUrl: '',
    isFeatured: true,
    displayOrder: 1,
    status: 'PUBLISHED',
  });

  useEffect(() => {
    fetchProjects();
  }, [selectedStatus]);

  const fetchProjects = async () => {
    setIsLoading(true);
    try {
      let query = `?limit=50`;
      if (selectedStatus !== 'ALL') query += `&status=${selectedStatus}`;
      if (search.trim()) query += `&search=${encodeURIComponent(search.trim())}`;

      const data = await apiRequest(`/admin/projects${query}`);
      setProjects(data.items || []);
    } catch (err) {
      console.error('Failed to load portfolio projects:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchProjects();
  };

  const openCreateModal = () => {
    setEditingProject(null);
    setFormData({
      title: '',
      slug: '',
      clientName: '',
      industry: 'Enterprise Software',
      shortDescription: '',
      overview: '',
      services: 'Custom Software Engineering, Cloud Infrastructure & DevOps',
      technologies: 'React, Node.js, PostgreSQL, Docker',
      coverImage: '/images/solutions/healthcare_solution.jpg',
      projectUrl: '',
      isFeatured: false,
      displayOrder: projects.length + 1,
      status: 'PUBLISHED',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (proj) => {
    setEditingProject(proj);
    setFormData({
      title: proj.title,
      slug: proj.slug,
      clientName: proj.clientName || '',
      industry: proj.industry,
      shortDescription: proj.shortDescription,
      overview: proj.overview,
      services: Array.isArray(proj.services) ? proj.services.join(', ') : '',
      technologies: Array.isArray(proj.technologies) ? proj.technologies.join(', ') : '',
      coverImage: proj.coverImage || '',
      projectUrl: proj.projectUrl || '',
      isFeatured: proj.isFeatured,
      displayOrder: proj.displayOrder,
      status: proj.status,
    });
    setIsModalOpen(true);
  };

  const handleTitleChange = (e) => {
    const title = e.target.value;
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    setFormData((prev) => ({
      ...prev,
      title,
      slug: editingProject ? prev.slug : slug,
    }));
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const data = new FormData();
      data.append('file', file);
      data.append('altText', formData.title || 'Portfolio project cover');

      const apiUrl = '/api/v1/admin/media/upload';
      const token = typeof window !== 'undefined' ? localStorage.getItem('emperor_token') : null;

      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: data,
      });

      if (!res.ok) {
        throw new Error('Upload failed with status ' + res.status);
      }

      const result = await res.json();
      if (result.url) {
        setFormData((prev) => ({ ...prev, coverImage: result.url }));
      }
    } catch (err) {
      alert('Failed to upload image: ' + err.message);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const servicesArray = formData.services
        ? formData.services.split(',').map((s) => s.trim()).filter(Boolean)
        : [];
      const techArray = formData.technologies
        ? formData.technologies.split(',').map((t) => t.trim()).filter(Boolean)
        : [];

      const payload = {
        ...formData,
        displayOrder: Number(formData.displayOrder),
        services: servicesArray,
        technologies: techArray,
      };

      if (editingProject) {
        await apiRequest(`/admin/projects/${editingProject.id}`, {
          method: 'PATCH',
          body: JSON.stringify(payload),
        });
      } else {
        await apiRequest('/admin/projects', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
      }

      setIsModalOpen(false);
      fetchProjects();
    } catch (err) {
      alert('Failed to save project: ' + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleTogglePublish = async (proj) => {
    try {
      const nextStatus = proj.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED';
      await apiRequest(`/admin/projects/${proj.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: nextStatus }),
      });
      fetchProjects();
    } catch (err) {
      alert('Failed to toggle status: ' + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this portfolio project?')) return;
    try {
      await apiRequest(`/admin/projects/${id}`, { method: 'DELETE' });
      setProjects((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      alert('Failed to delete project: ' + err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">Portfolio & Projects CMS</h1>
          <p className="text-xs text-slate-400 mt-1">
            Showcase enterprise case studies, technology stacks, and client delivery results on the public site.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors cursor-pointer shadow-md shadow-indigo-600/20 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-[#0B0E14] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {['ALL', 'PUBLISHED', 'DRAFT'].map((s) => (
            <button
              key={s}
              onClick={() => setSelectedStatus(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                selectedStatus === s
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <form onSubmit={handleSearchSubmit} className="relative w-full md:w-72">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, client, or tech..."
            className="w-full pl-9 pr-4 py-1.5 bg-[#121722] border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2 pointer-events-none" />
        </form>
      </div>

      {/* Projects Table */}
      <div className="bg-[#0B0E14] border border-white/10 rounded-2xl overflow-hidden">
        {isLoading ? (
          <div className="py-20 text-center text-xs text-slate-500">
            Loading portfolio projects...
          </div>
        ) : projects.length === 0 ? (
          <div className="py-16 text-center text-xs text-slate-500">
            No projects found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 font-semibold uppercase tracking-wider text-[11px] bg-white/[0.02]">
                  <th className="py-3.5 px-4">Order</th>
                  <th className="py-3.5 px-4">Project Title & Slug</th>
                  <th className="py-3.5 px-4">Industry / Client</th>
                  <th className="py-3.5 px-4">Technologies</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {projects.map((proj) => (
                  <tr key={proj.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-4 font-mono text-slate-500 text-xs">
                      #{proj.displayOrder}
                    </td>

                    <td className="py-3.5 px-4 max-w-xs">
                      <div className="flex items-center gap-2">
                        {proj.isFeatured && (
                          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />
                        )}
                        <div>
                          <p className="font-semibold text-white">{proj.title}</p>
                          <p className="text-slate-500 text-[11px] font-mono mt-0.5">/{proj.slug}</p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-slate-300">
                      <p className="font-medium text-slate-200">{proj.industry}</p>
                      <p className="text-slate-500 text-[11px]">{proj.clientName || 'Confidential Enterprise'}</p>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap gap-1 max-w-xs">
                        {proj.technologies?.slice(0, 3).map((t, idx) => (
                          <span key={idx} className="px-1.5 py-0.5 rounded bg-white/5 text-[10px] text-slate-300">
                            {t}
                          </span>
                        ))}
                        {proj.technologies?.length > 3 && (
                          <span className="text-[10px] text-slate-500">+{proj.technologies.length - 3}</span>
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => handleTogglePublish(proj)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border cursor-pointer transition-colors ${
                          STATUS_BADGES[proj.status] || ''
                        }`}
                        title="Click to toggle publish"
                      >
                        {proj.status}
                      </button>
                    </td>

                    <td className="py-3.5 px-4 text-right space-x-2">
                      <Link
                        href={`/portfolio/${proj.slug}`}
                        target="_blank"
                        className="inline-block p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                        title="View Public Project"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        onClick={() => openEditModal(proj)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                        title="Edit Project"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(proj.id)}
                        className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors cursor-pointer"
                        title="Delete Project"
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
      </div>

      {/* Create / Edit Project Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-3xl bg-[#0B0E14] border border-white/10 rounded-2xl p-6 max-h-[92vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h2 className="text-base font-bold text-white">
                {editingProject ? 'Edit Portfolio Project' : 'Add New Portfolio Project'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Project Title</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={handleTitleChange}
                    placeholder="e.g. Distributed Core Banking Ledger"
                    className="w-full px-3 py-2 bg-[#121722] border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">URL Slug</label>
                  <input
                    type="text"
                    required
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    placeholder="e.g. distributed-core-banking-ledger"
                    className="w-full px-3 py-2 bg-[#121722] border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-500 font-mono text-[11px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Industry</label>
                  <input
                    type="text"
                    required
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    placeholder="e.g. FinTech & Banking"
                    className="w-full px-3 py-2 bg-[#121722] border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Client Name</label>
                  <input
                    type="text"
                    value={formData.clientName}
                    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                    placeholder="Client or Confidential"
                    className="w-full px-3 py-2 bg-[#121722] border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Display Order</label>
                  <input
                    type="number"
                    value={formData.displayOrder}
                    onChange={(e) => setFormData({ ...formData, displayOrder: e.target.value })}
                    className="w-full px-3 py-2 bg-[#121722] border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Services Provided (Comma-separated)</label>
                  <input
                    type="text"
                    value={formData.services}
                    onChange={(e) => setFormData({ ...formData, services: e.target.value })}
                    placeholder="Custom Software Engineering, AI Solutions"
                    className="w-full px-3 py-2 bg-[#121722] border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Technologies Used (Comma-separated)</label>
                  <input
                    type="text"
                    value={formData.technologies}
                    onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
                    placeholder="Next.js, NestJS, PostgreSQL, Kafka"
                    className="w-full px-3 py-2 bg-[#121722] border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              {/* Project Cover & Preview Section */}
              <div className="p-4 rounded-xl bg-[#121722] border border-white/10 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <label className="text-slate-300 font-semibold flex items-center gap-2">
                    <ImageIcon className="w-4 h-4 text-indigo-400" />
                    <span>Project Featured Cover & Visual Banner</span>
                  </label>
                  <span className="text-[11px] text-slate-400">
                    Featured in portfolio showcase, cards, and case study hero
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  {/* Visual Preview Box */}
                  <div className="md:col-span-5 relative group rounded-xl overflow-hidden border border-white/10 bg-[#0B0E14] aspect-[16/9] flex items-center justify-center">
                    {formData.coverImage ? (
                      <>
                        <div
                          className="absolute inset-0 bg-cover bg-center filter blur-xl opacity-35 scale-125 pointer-events-none"
                          style={{ backgroundImage: `url(${formData.coverImage})` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                        <img
                          src={formData.coverImage}
                          alt="Cover preview"
                          className="relative z-10 w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.src = '/images/solutions/healthcare_solution.jpg';
                          }}
                        />

                        <div className="absolute bottom-2 left-2 right-2 z-20 flex items-center justify-between text-[10px] text-white bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10">
                          <span className="truncate max-w-[130px] font-mono text-[9px] text-slate-300">{formData.coverImage}</span>
                          <button
                            type="button"
                            onClick={() => setFormData({ ...formData, coverImage: '' })}
                            className="text-rose-400 hover:text-rose-300 flex items-center gap-1 cursor-pointer shrink-0 ml-2"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="text-center p-4 text-slate-500">
                        <ImageIcon className="w-7 h-7 mx-auto mb-1.5 opacity-40 text-slate-400" />
                        <p className="text-[11px] font-medium text-slate-400">No Image Selected</p>
                        <p className="text-[10px] text-slate-500">Upload or paste an image URL</p>
                      </div>
                    )}
                  </div>

                  {/* Input & Controls */}
                  <div className="md:col-span-7 space-y-2.5">
                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Image URL / File Path</label>
                      <input
                        type="text"
                        value={formData.coverImage}
                        onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
                        placeholder="/images/fintech_advantage.jpg"
                        className="w-full px-3 py-2 bg-[#0B0E14] border border-white/10 rounded-xl text-white font-mono text-[11px] focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs cursor-pointer transition-colors shadow-sm shadow-indigo-600/20">
                        <Upload className="w-3.5 h-3.5" />
                        <span>{isUploading ? 'Uploading...' : 'Upload Image'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          disabled={isUploading}
                          className="hidden"
                        />
                      </label>

                      <button
                        type="button"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            coverImage: '/images/solutions/healthcare_solution.jpg',
                          })
                        }
                        className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 text-[10px] border border-white/10 transition-colors cursor-pointer"
                      >
                        Healthcare Asset
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            coverImage: '/images/fintech_advantage.jpg',
                          })
                        }
                        className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 text-[10px] border border-white/10 transition-colors cursor-pointer"
                      >
                        Fintech Asset
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Live Project / Demo Link</label>
                <input
                    type="text"
                    value={formData.projectUrl}
                    onChange={(e) => setFormData({ ...formData, projectUrl: e.target.value })}
                    placeholder="https://..."
                    className="w-full px-3 py-2 bg-[#121722] border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Short Description</label>
                <textarea
                  rows={2}
                  required
                  value={formData.shortDescription}
                  onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                  placeholder="Summary displayed on portfolio cards..."
                  className="w-full px-3 py-2 bg-[#121722] border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-500 leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Full Project Overview / Case Study</label>
                <textarea
                  rows={6}
                  required
                  value={formData.overview}
                  onChange={(e) => setFormData({ ...formData, overview: e.target.value })}
                  placeholder="Comprehensive case study breakdown including challenges, technical architecture, and business outcomes..."
                  className="w-full p-3 bg-[#121722] border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-500 leading-relaxed"
                />
              </div>

              <div className="flex items-center gap-6 pt-2">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="proj-featured-check"
                    checked={formData.isFeatured}
                    onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                    className="rounded text-indigo-600 focus:ring-0"
                  />
                  <label htmlFor="proj-featured-check" className="text-slate-300 font-medium">
                    Mark as Featured Showcase
                  </label>
                </div>

                <div className="flex items-center gap-2">
                  <label className="text-slate-300 font-medium">Status:</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="px-2.5 py-1 bg-[#121722] border border-white/10 rounded-lg text-white font-semibold"
                  >
                    <option value="DRAFT">DRAFT</option>
                    <option value="PUBLISHED">PUBLISHED</option>
                    <option value="ARCHIVED">ARCHIVED</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {isSaving ? 'Saving Project...' : 'Save Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
