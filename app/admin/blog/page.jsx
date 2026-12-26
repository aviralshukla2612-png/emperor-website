'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  AlertCircle,
  X,
  Eye,
  Tag,
  Calendar,
  Layers,
  Search,
  ExternalLink,
  Upload,
  Image as ImageIcon,
  Sparkles,
  LayoutTemplate,
  CreditCard,
  ArrowRight
} from 'lucide-react';
import { apiRequest } from '../../lib/api';

const STATUS_BADGES = {
  PUBLISHED: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  DRAFT: 'bg-slate-500/10 text-slate-600 border-slate-500/20',
  SCHEDULED: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  ARCHIVED: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
};

export default function AdminBlogPage() {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [search, setSearch] = useState('');

  // Modals
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [imagePreviewTab, setImagePreviewTab] = useState('HERO'); // 'HERO' | 'CARD'

  // Category creation
  const [newCatName, setNewCatName] = useState('');
  const [newCatSlug, setNewCatSlug] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    sections: [],
    coverImage: '',
    authorName: 'Emperor Smart Solutions',
    categoryId: '',
    readTime: '6 min read',
    status: 'DRAFT',
    metaTitle: '',
    metaDescription: '',
    metaKeywords: '',
  });

  useEffect(() => {
    fetchPosts();
    fetchCategories();
  }, [selectedStatus]);

  const fetchPosts = async () => {
    setIsLoading(true);
    try {
      let query = `?limit=50`;
      if (selectedStatus !== 'ALL') query += `&status=${selectedStatus}`;
      if (search.trim()) query += `&search=${encodeURIComponent(search.trim())}`;

      const data = await apiRequest(`/admin/blog${query}`);
      setPosts(data.items || []);
    } catch (err) {
      console.error('Failed to load posts:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const data = await apiRequest('/admin/blog/categories');
      setCategories(data || []);
    } catch (err) {
      console.error('Failed to load categories:', err);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchPosts();
  };

  const openCreateModal = () => {
    setEditingPost(null);
    setFormData({
      title: '',
      slug: '',
      excerpt: '',
      content: '## Overview\n\nWrite article in Markdown or plain text...',
      coverImage: '/images/how-to-choose-best-website-development-company.jpeg',
      authorName: 'Emperor Smart Solutions',
      categoryId: categories[0]?.id || '',
      readTime: '6 min read',
      status: 'PUBLISHED',
      metaTitle: '',
      metaDescription: '',
      metaKeywords: 'website development, enterprise technology',
    });
    setImagePreviewTab('HERO');
    setIsEditorOpen(true);
  };

  const openEditModal = (post) => {
    setEditingPost(post);
    setFormData({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      sections: Array.isArray(post.sections) ? post.sections : [],
      coverImage: post.coverImage || '/images/how-to-choose-best-website-development-company.jpeg',
      authorName: post.authorName,
      categoryId: post.categoryId || '',
      readTime: post.readTime || '5 min read',
      status: post.status,
      metaTitle: post.metaTitle || '',
      metaDescription: post.metaDescription || '',
      metaKeywords: Array.isArray(post.metaKeywords) ? post.metaKeywords.join(', ') : '',
    });
    setImagePreviewTab('HERO');
    setIsEditorOpen(true);
  };

  const handleTitleChange = (e) => {
    const title = e.target.value;
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    setFormData((prev) => ({
      ...prev,
      title,
      slug: editingPost ? prev.slug : slug,
    }));
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const data = new FormData();
      data.append('file', file);
      data.append('altText', formData.title || 'Blog cover image');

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
      const keywordsArray = formData.metaKeywords
        ? formData.metaKeywords.split(',').map((k) => k.trim()).filter(Boolean)
        : [];

      const payload = {
        ...formData,
        categoryId: formData.categoryId || undefined,
        metaKeywords: keywordsArray,
      };

      if (editingPost) {
        await apiRequest(`/admin/blog/${editingPost.id}`, {
          method: 'PATCH',
          body: JSON.stringify(payload),
        });
      } else {
        await apiRequest('/admin/blog', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
      }

      setIsEditorOpen(false);
      fetchPosts();
    } catch (err) {
      alert('Error saving blog post: ' + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handlePublishToggle = async (post) => {
    try {
      if (post.status === 'PUBLISHED') {
        await apiRequest(`/admin/blog/${post.id}/unpublish`, { method: 'POST' });
      } else {
        await apiRequest(`/admin/blog/${post.id}/publish`, { method: 'POST' });
      }
      fetchPosts();
    } catch (err) {
      alert('Failed to update status: ' + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this article?')) return;
    try {
      await apiRequest(`/admin/blog/${id}`, { method: 'DELETE' });
      setPosts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      alert('Failed to delete post: ' + err.message);
    }
  };

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;

    try {
      const slug = newCatSlug.trim() || newCatName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      await apiRequest('/admin/blog/categories', {
        method: 'POST',
        body: JSON.stringify({ name: newCatName.trim(), slug }),
      });
      setNewCatName('');
      setNewCatSlug('');
      fetchCategories();
    } catch (err) {
      alert('Failed to create category: ' + err.message);
    }
  };

  const handleDeleteCategory = async (id) => {
    if (!confirm('Delete this category?')) return;
    try {
      await apiRequest(`/admin/blog/categories/${id}`, { method: 'DELETE' });
      fetchCategories();
    } catch (err) {
      alert('Failed to delete category: ' + err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">Blog & Insights CMS</h1>
          <p className="text-xs text-slate-600 mt-1">
            Author, schedule, and publish technical thought leadership articles directly to the public website.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsCategoryModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Manage Categories</span>
          </button>
          <button
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition-colors cursor-pointer shadow-md shadow-indigo-600/20"
          >
            <Plus className="w-4 h-4" />
            <span>New Article</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-2xl bg-white text-slate-900 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {['ALL', 'PUBLISHED', 'DRAFT', 'SCHEDULED'].map((s) => (
            <button
              key={s}
              onClick={() => setSelectedStatus(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                selectedStatus === s
                  ? 'bg-[#C8CDD4] text-[#090A0D]'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/5'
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
            placeholder="Search articles by title or keyword..."
            className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-500 focus:outline-none focus:border-[#C8CDD4]"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2 pointer-events-none" />
        </form>
      </div>

      {/* Posts Table */}
      <div className="bg-white text-slate-900 border border-slate-200 rounded-2xl overflow-hidden">
        {isLoading ? (
          <div className="py-20 text-center text-xs text-slate-500">
            Loading articles...
          </div>
        ) : posts.length === 0 ? (
          <div className="py-16 text-center text-xs text-slate-500">
            No articles match your criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-600 font-semibold uppercase tracking-wider text-[11px] bg-white/[0.02]">
                  <th className="py-3.5 px-4">Article Title & Slug</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Author</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Published Date</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {posts.map((post) => (
                  <tr key={post.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-4 max-w-xs sm:max-w-md">
                      <p className="font-semibold text-slate-900 truncate">{post.title}</p>
                      <p className="text-slate-500 text-[11px] font-mono mt-0.5 truncate">/blog/{post.slug}</p>
                    </td>

                    <td className="py-3.5 px-4 text-slate-700">
                      {post.category?.name || 'Uncategorized'}
                    </td>

                    <td className="py-3.5 px-4 text-slate-600">
                      {post.authorName}
                    </td>

                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => handlePublishToggle(post)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border cursor-pointer transition-colors ${
                          STATUS_BADGES[post.status] || ''
                        }`}
                        title="Click to toggle publish status"
                      >
                        {post.status}
                      </button>
                    </td>

                    <td className="py-3.5 px-4 text-slate-600 text-[11px]">
                      {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : '—'}
                    </td>

                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-2">
                        <Link
                          href={`/blog/${post.slug}`}
                          target="_blank"
                          className="inline-flex items-center justify-center p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-700 hover:text-slate-900 transition-colors"
                          title="View Public Article"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          onClick={() => openEditModal(post)}
                          className="inline-flex items-center justify-center p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-700 hover:text-slate-900 transition-colors cursor-pointer"
                          title="Edit Article"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(post.id)}
                          className="inline-flex items-center justify-center p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors cursor-pointer"
                          title="Delete Article"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Editor Modal */}
      {isEditorOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-4xl bg-white text-slate-900 border border-slate-200 rounded-2xl p-6 max-h-[92vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h2 className="text-base font-bold text-slate-900">
                {editingPost ? 'Edit Blog Article' : 'Compose New Blog Article'}
              </h2>
              <button
                onClick={() => setIsEditorOpen(false)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Article Title</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={handleTitleChange}
                    placeholder="e.g. Building Enterprise RAG Pipelines in 2026"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-[#C8CDD4] font-medium"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">URL Slug</label>
                  <input
                    type="text"
                    required
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    placeholder="e.g. building-enterprise-rag-pipelines-2026"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-[#C8CDD4] font-mono text-[11px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Category</label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-[#C8CDD4]"
                  >
                    <option value="">Select Category</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Author Name</label>
                  <input
                    type="text"
                    value={formData.authorName}
                    onChange={(e) => setFormData({ ...formData, authorName: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-[#C8CDD4]"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Estimated Read Time</label>
                  <input
                    type="text"
                    value={formData.readTime}
                    onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                    placeholder="e.g. 7 min read"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-[#C8CDD4]"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Publication Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-[#C8CDD4] font-semibold"
                  >
                    <option value="DRAFT">DRAFT</option>
                    <option value="PUBLISHED">PUBLISHED</option>
                    <option value="SCHEDULED">SCHEDULED</option>
                    <option value="ARCHIVED">ARCHIVED</option>
                  </select>
                </div>
              </div>

              {/* Cover & Hero Background Image Section */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <label className="block text-slate-700 font-semibold text-xs">Cover Image</label>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  {formData.coverImage && (
                    <img src={formData.coverImage} alt="Cover preview" className="w-36 h-20 object-cover rounded-lg border border-slate-200 shrink-0" />
                  )}
                  <div className="flex-1 w-full flex items-center gap-2">
                    <input
                      type="text"
                      value={formData.coverImage}
                      onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
                      placeholder="/images/cover.jpg or upload ->"
                      className="flex-1 px-3 py-2 bg-white text-slate-900 border border-slate-200 rounded-lg text-slate-900 text-xs"
                    />
                    <label className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer shrink-0">
                      {isUploading ? 'Uploading...' : 'Upload Image'}
                      <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Summary / Excerpt</label>
                <textarea
                  rows={2}
                  required
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  placeholder="Concise overview displayed on listing cards..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-[#C8CDD4] leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Article Content (Markdown / Intro Summary)</label>
                <textarea
                  rows={5}
                  required
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Introductory summary or markdown content..."
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-mono text-[11px] focus:outline-none focus:border-[#C8CDD4] leading-relaxed"
                />
              </div>

              {/* Structured H2 Sections Builder */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[11px] text-[#C8CDD4] font-bold uppercase tracking-wider block">
                      Structured H2 Sections (Fixed Blog Layout)
                    </span>
                    <span className="text-[10px] text-slate-600">
                      Each block renders as an H2 heading, optional image, paragraphs, and bullet points.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        sections: [
                          ...(prev.sections || []),
                          { id: `sec-${Date.now()}`, heading: '', level: 'h2', image: '', content: [''], bulletPoints: [] },
                        ],
                      }))
                    }
                    className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-semibold"
                  >
                    + Add H2 Section
                  </button>
                </div>

                {(formData.sections || []).map((sec, idx) => (
                  <div key={sec.id || idx} className="p-3.5 rounded-xl bg-white text-slate-900 border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-600 uppercase">Section #{idx + 1} (H2)</span>
                      <button
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            sections: prev.sections.filter((_, i) => i !== idx),
                          }))
                        }
                        className="text-[10px] text-rose-400 hover:text-rose-300 font-semibold"
                      >
                        Remove
                      </button>
                    </div>
                    <input
                      type="text"
                      placeholder="H2 Heading (e.g. 7 steps to get recommended by AI)"
                      value={sec.heading || ''}
                      onChange={(e) => {
                        const updated = [...formData.sections];
                        updated[idx] = { ...updated[idx], heading: e.target.value };
                        setFormData({ ...formData, sections: updated });
                      }}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 text-xs font-semibold"
                    />
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="Section Image URL (or upload ->)"
                        value={sec.image || ''}
                        onChange={(e) => {
                          const updated = [...formData.sections];
                          updated[idx] = { ...updated[idx], image: e.target.value };
                          setFormData({ ...formData, sections: updated });
                        }}
                        className="flex-1 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 text-[11px]"
                      />
                      <label className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-900 text-[11px] font-semibold cursor-pointer">
                        Upload
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const fd = new FormData();
                            fd.append('file', file);
                            const token = localStorage.getItem('token');
                            const res = await fetch('/api/v1/admin/media/upload', {
                              method: 'POST',
                              headers: token ? { Authorization: `Bearer ${token}` } : {},
                              body: fd,
                            });
                            if (res.ok) {
                              const data = await res.json();
                              const updated = [...formData.sections];
                              updated[idx] = { ...updated[idx], image: data.url };
                              setFormData((prev) => ({ ...prev, sections: updated }));
                            }
                          }}
                        />
                      </label>
                    </div>
                    <textarea
                      rows={3}
                      placeholder="Section paragraphs (separate paragraphs with a blank line)"
                      value={Array.isArray(sec.content) ? sec.content.join('\n\n') : sec.content || ''}
                      onChange={(e) => {
                        const updated = [...formData.sections];
                        updated[idx] = { ...updated[idx], content: e.target.value.split(/\n\n+/).filter(Boolean) };
                        setFormData({ ...formData, sections: updated });
                      }}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 text-[11px]"
                    />
                    <textarea
                      rows={2}
                      placeholder="Bullet points (one per line, optional)"
                      value={Array.isArray(sec.bulletPoints) ? sec.bulletPoints.join('\n') : ''}
                      onChange={(e) => {
                        const updated = [...formData.sections];
                        updated[idx] = { ...updated[idx], bulletPoints: e.target.value.split('\n').filter((l) => l.trim()) };
                        setFormData({ ...formData, sections: updated });
                      }}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 text-[11px]"
                    />
                  </div>
                ))}
              </div>

              {/* Optional SEO Meta Fields */}
              <details className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <summary className="text-[11px] text-[#C8CDD4] font-bold uppercase tracking-wider cursor-pointer select-none">
                  Optional: SEO Settings (Meta Title, Keywords, Description)
                </summary>
                <div className="space-y-3 mt-3 pt-3 border-t border-slate-200">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-600 font-medium mb-1">Meta Title</label>
                    <input
                      type="text"
                      value={formData.metaTitle}
                      onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
                      placeholder="Title tag for Google SERP..."
                      className="w-full px-3 py-1.5 bg-white text-slate-900 border border-slate-200 rounded-lg text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-600 font-medium mb-1">Meta Keywords</label>
                    <input
                      type="text"
                      value={formData.metaKeywords}
                      onChange={(e) => setFormData({ ...formData, metaKeywords: e.target.value })}
                      placeholder="keyword1, keyword2, keyword3"
                      className="w-full px-3 py-1.5 bg-white text-slate-900 border border-slate-200 rounded-lg text-slate-900"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-slate-600 font-medium mb-1">Meta Description</label>
                  <input
                    type="text"
                    value={formData.metaDescription}
                    onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
                    placeholder="Short 150-160 character description..."
                    className="w-full px-3 py-1.5 bg-white text-slate-900 border border-slate-200 rounded-lg text-slate-900"
                  />
                </div>
                </div>
              </details>

              <div className="flex justify-end gap-2 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsEditorOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-700 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {isSaving ? 'Saving Article...' : 'Save Article'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Category Management Modal */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white text-slate-900 border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h2 className="text-base font-bold text-slate-900">Manage Blog Categories</h2>
              <button
                onClick={() => setIsCategoryModalOpen(false)}
                className="p-1 rounded bg-white/5 text-slate-600 hover:text-slate-900"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateCategory} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Category Name</label>
                <input
                  type="text"
                  required
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  placeholder="e.g. Machine Learning"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl transition-colors cursor-pointer"
              >
                Add Category
              </button>
            </form>

            <div className="divide-y divide-white/5 max-h-56 overflow-y-auto text-xs pt-2">
              {categories.map((cat) => (
                <div key={cat.id} className="py-2.5 flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-slate-900">{cat.name}</span>
                    <span className="text-[10px] text-slate-500 block">/{cat.slug} • {cat._count?.posts || 0} articles</span>
                  </div>
                  <button
                    onClick={() => handleDeleteCategory(cat.id)}
                    className="p-1 text-rose-400 hover:text-rose-300 cursor-pointer"
                    title="Delete Category"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
