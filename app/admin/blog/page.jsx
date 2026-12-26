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
  DRAFT: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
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
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">Blog & Insights CMS</h1>
          <p className="text-xs text-slate-400 mt-1">
            Author, schedule, and publish technical thought leadership articles directly to the public website.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsCategoryModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-300 transition-colors cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Manage Categories</span>
          </button>
          <button
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors cursor-pointer shadow-md shadow-indigo-600/20"
          >
            <Plus className="w-4 h-4" />
            <span>New Article</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-2xl bg-[#0B0E14] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {['ALL', 'PUBLISHED', 'DRAFT', 'SCHEDULED'].map((s) => (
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
            placeholder="Search articles by title or keyword..."
            className="w-full pl-9 pr-4 py-1.5 bg-[#121722] border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2 pointer-events-none" />
        </form>
      </div>

      {/* Posts Table */}
      <div className="bg-[#0B0E14] border border-white/10 rounded-2xl overflow-hidden">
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
                <tr className="border-b border-white/10 text-slate-400 font-semibold uppercase tracking-wider text-[11px] bg-white/[0.02]">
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
                      <p className="font-semibold text-white truncate">{post.title}</p>
                      <p className="text-slate-500 text-[11px] font-mono mt-0.5 truncate">/blog/{post.slug}</p>
                    </td>

                    <td className="py-3.5 px-4 text-slate-300">
                      {post.category?.name || 'Uncategorized'}
                    </td>

                    <td className="py-3.5 px-4 text-slate-400">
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

                    <td className="py-3.5 px-4 text-slate-400 text-[11px]">
                      {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : '—'}
                    </td>

                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-2">
                        <Link
                          href={`/blog/${post.slug}`}
                          target="_blank"
                          className="inline-flex items-center justify-center p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                          title="View Public Article"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          onClick={() => openEditModal(post)}
                          className="inline-flex items-center justify-center p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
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
          <div className="w-full max-w-4xl bg-[#0B0E14] border border-white/10 rounded-2xl p-6 max-h-[92vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h2 className="text-base font-bold text-white">
                {editingPost ? 'Edit Blog Article' : 'Compose New Blog Article'}
              </h2>
              <button
                onClick={() => setIsEditorOpen(false)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Article Title</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={handleTitleChange}
                    placeholder="e.g. Building Enterprise RAG Pipelines in 2026"
                    className="w-full px-3 py-2 bg-[#121722] border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">URL Slug</label>
                  <input
                    type="text"
                    required
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    placeholder="e.g. building-enterprise-rag-pipelines-2026"
                    className="w-full px-3 py-2 bg-[#121722] border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-500 font-mono text-[11px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Category</label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                    className="w-full px-3 py-2 bg-[#121722] border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value="">Select Category</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Author Name</label>
                  <input
                    type="text"
                    value={formData.authorName}
                    onChange={(e) => setFormData({ ...formData, authorName: e.target.value })}
                    className="w-full px-3 py-2 bg-[#121722] border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Estimated Read Time</label>
                  <input
                    type="text"
                    value={formData.readTime}
                    onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                    placeholder="e.g. 7 min read"
                    className="w-full px-3 py-2 bg-[#121722] border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Publication Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-3 py-2 bg-[#121722] border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-500 font-semibold"
                  >
                    <option value="DRAFT">DRAFT</option>
                    <option value="PUBLISHED">PUBLISHED</option>
                    <option value="SCHEDULED">SCHEDULED</option>
                    <option value="ARCHIVED">ARCHIVED</option>
                  </select>
                </div>
              </div>

              {/* Cover & Hero Background Image Section */}
              <div className="p-4 rounded-xl bg-[#121722] border border-white/10 space-y-3.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ImageIcon className="w-4 h-4 text-indigo-400" />
                    <span className="text-slate-200 font-bold text-xs">Featured Image &amp; Visual Previews</span>
                  </div>

                  {/* Dual Mode Switcher: Hero Banner vs Listing Card */}
                  <div className="flex items-center p-0.5 rounded-lg bg-[#0B0E14] border border-white/10 self-start sm:self-auto">
                    <button
                      type="button"
                      onClick={() => setImagePreviewTab('HERO')}
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                        imagePreviewTab === 'HERO'
                          ? 'bg-indigo-600 text-white shadow-sm'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <LayoutTemplate className="w-3 h-3" />
                      <span>Hero Banner View</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setImagePreviewTab('CARD')}
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                        imagePreviewTab === 'CARD'
                          ? 'bg-indigo-600 text-white shadow-sm'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <CreditCard className="w-3 h-3" />
                      <span>Card Image View</span>
                    </button>
                  </div>
                </div>

                {/* Interactive Preview Container */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                  {/* Left Column: Realistic Live Preview */}
                  <div className="lg:col-span-6 bg-[#0B0E14] border border-white/10 rounded-xl overflow-hidden p-3 relative">
                    {imagePreviewTab === 'HERO' ? (
                      /* Mode A: Hero Banner Preview */
                      <div className="relative rounded-lg overflow-hidden border border-white/10 bg-[#090d14] text-white p-4 min-h-[170px] flex flex-col justify-between">
                        {/* Atmospheric Background */}
                        {formData.coverImage ? (
                          <div className="absolute inset-0 pointer-events-none overflow-hidden select-none" aria-hidden="true">
                            <img
                              src={formData.coverImage}
                              alt=""
                              className="w-full h-full object-cover filter blur-2xl opacity-35 scale-125"
                            />
                            <div className="absolute inset-0 bg-gradient-to-b from-[#090d14]/70 via-[#090d14]/85 to-[#090d14]" />
                          </div>
                        ) : null}

                        {/* Top Metadata */}
                        <div className="relative z-10 space-y-2">
                          <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                            <span>Blog</span>
                            <span>•</span>
                            <span className="px-2 py-0.5 rounded-full bg-white/10 text-slate-300 font-semibold uppercase text-[9px]">
                              {categories.find((c) => c.id === formData.categoryId)?.name || 'Web Development'}
                            </span>
                            <span>•</span>
                            <span>{formData.readTime || '8 min read'}</span>
                          </div>

                          <h3 className="font-extrabold text-sm sm:text-base text-white leading-snug line-clamp-2">
                            {formData.title || 'How to Choose the Best Website Development Company in 2026'}
                          </h3>
                        </div>

                        {/* Embedded Thumbnail Bar */}
                        <div className="relative z-10 mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-5 h-5 rounded-full bg-slate-800 border border-white/20 flex items-center justify-center text-[9px] font-bold text-white">
                              E
                            </div>
                            <span className="text-[10px] text-slate-300 font-medium">By {formData.authorName || 'Emperor'}</span>
                          </div>
                          <span className="text-[9px] text-indigo-400 font-medium flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />
                            Hero Atmospheric BG Active
                          </span>
                        </div>
                      </div>
                    ) : (
                      /* Mode B: Public Listing Card Preview */
                      <div className="max-w-xs mx-auto rounded-xl border border-white/10 bg-[#06070A] overflow-hidden p-3 space-y-3">
                        {/* 16:9 Card Thumbnail */}
                        <div className="relative rounded-lg overflow-hidden border border-white/10 bg-slate-900 aspect-[16/9] flex items-center justify-center">
                          {formData.coverImage ? (
                            <img
                              src={formData.coverImage}
                              alt="Card preview"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="text-center p-3 text-slate-500">
                              <ImageIcon className="w-6 h-6 mx-auto mb-1 opacity-40 text-slate-400" />
                              <span className="text-[10px]">No image assigned</span>
                            </div>
                          )}
                        </div>

                        {/* Card Details */}
                        <div className="space-y-1.5 text-left">
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded-full bg-white/10 text-slate-300 font-semibold uppercase text-[9px]">
                              {categories.find((c) => c.id === formData.categoryId)?.name || 'Web Development'}
                            </span>
                            <span className="text-[10px] text-slate-400">{formData.readTime || '8 min read'}</span>
                          </div>

                          <h4 className="font-bold text-xs text-white line-clamp-2 leading-tight">
                            {formData.title || 'How to Choose the Best Website Development Company for Your Business...'}
                          </h4>

                          <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">
                            {formData.excerpt || 'A complete, jargon-free guide on what a web development company really does, realistic costs...'}
                          </p>

                          <div className="pt-2 flex items-center justify-between text-[10px] text-indigo-400 font-semibold">
                            <span>Read Full Article</span>
                            <ArrowRight className="w-3 h-3" />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Image Selection & Upload Controls */}
                  <div className="lg:col-span-6 space-y-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                        Image File Path or CDN URL
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={formData.coverImage}
                          onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
                          placeholder="e.g. /images/how-to-choose-best-website-development-company.jpeg"
                          className="w-full px-3 py-2 bg-[#0B0E14] border border-white/10 rounded-xl text-white font-mono text-[11px] focus:outline-none focus:border-indigo-500"
                        />
                        {formData.coverImage && (
                          <button
                            type="button"
                            onClick={() => setFormData({ ...formData, coverImage: '' })}
                            className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors cursor-pointer shrink-0"
                            title="Clear Image"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs cursor-pointer transition-colors shadow-sm shadow-indigo-600/20">
                        <Upload className="w-3.5 h-3.5" />
                        <span>{isUploading ? 'Uploading...' : 'Upload Local Image'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          disabled={isUploading}
                          className="hidden"
                        />
                      </label>

                      <span className="text-[10px] text-slate-500">Supports PNG, JPG, WebP</span>
                    </div>

                    {/* Quick Asset Presets */}
                    <div className="pt-2 border-t border-white/5 space-y-1.5">
                      <span className="text-[10px] text-slate-400 font-semibold block uppercase tracking-wider">
                        1-Click Brand Asset Presets
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setFormData({
                              ...formData,
                              coverImage: '/images/how-to-choose-best-website-development-company.jpeg',
                            })
                          }
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-medium border transition-colors cursor-pointer ${
                            formData.coverImage === '/images/how-to-choose-best-website-development-company.jpeg'
                              ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300'
                              : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
                          }`}
                        >
                          Web Dev 2026 Cover
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setFormData({
                              ...formData,
                              coverImage: '/images/solutions/healthcare_solution.jpg',
                            })
                          }
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-medium border transition-colors cursor-pointer ${
                            formData.coverImage === '/images/solutions/healthcare_solution.jpg'
                              ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300'
                              : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
                          }`}
                        >
                          Healthcare AI
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setFormData({
                              ...formData,
                              coverImage: '/images/fintech_advantage.jpg',
                            })
                          }
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-medium border transition-colors cursor-pointer ${
                            formData.coverImage === '/images/fintech_advantage.jpg'
                              ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300'
                              : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
                          }`}
                        >
                          Fintech Edge
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setFormData({
                              ...formData,
                              coverImage: '/images/coming_soon_blog.jpg',
                            })
                          }
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-medium border transition-colors cursor-pointer ${
                            formData.coverImage === '/images/coming_soon_blog.jpg'
                              ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300'
                              : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
                          }`}
                        >
                          Brand Fallback
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Summary / Excerpt</label>
                <textarea
                  rows={2}
                  required
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  placeholder="Concise overview displayed on listing cards..."
                  className="w-full px-3 py-2 bg-[#121722] border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-500 leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Article Content (Markdown / Intro Summary)</label>
                <textarea
                  rows={5}
                  required
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Introductory summary or markdown content..."
                  className="w-full p-3 bg-[#121722] border border-white/10 rounded-xl text-white font-mono text-[11px] focus:outline-none focus:border-indigo-500 leading-relaxed"
                />
              </div>

              {/* Structured H2 Sections Builder */}
              <div className="p-4 rounded-xl bg-[#121722] border border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[11px] text-indigo-400 font-bold uppercase tracking-wider block">
                      Structured H2 Sections (Fixed Blog Layout)
                    </span>
                    <span className="text-[10px] text-slate-400">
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
                    className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-semibold"
                  >
                    + Add H2 Section
                  </button>
                </div>

                {(formData.sections || []).map((sec, idx) => (
                  <div key={sec.id || idx} className="p-3.5 rounded-xl bg-[#0B0E14] border border-white/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Section #{idx + 1} (H2)</span>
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
                      className="w-full px-3 py-2 bg-[#121722] border border-white/10 rounded-lg text-white text-xs font-semibold"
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
                        className="flex-1 px-3 py-1.5 bg-[#121722] border border-white/10 rounded-lg text-white text-[11px]"
                      />
                      <label className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-semibold cursor-pointer">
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
                      className="w-full p-2.5 bg-[#121722] border border-white/10 rounded-lg text-white text-[11px]"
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
                      className="w-full p-2.5 bg-[#121722] border border-white/10 rounded-lg text-white text-[11px]"
                    />
                  </div>
                ))}
              </div>

              {/* SEO Meta Fields */}
              <div className="p-4 rounded-xl bg-[#121722] border border-white/5 space-y-3">
                <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider block">
                  Search Engine Optimization (SEO Metadata)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 font-medium mb-1">Meta Title</label>
                    <input
                      type="text"
                      value={formData.metaTitle}
                      onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
                      placeholder="Title tag for Google SERP..."
                      className="w-full px-3 py-1.5 bg-[#0B0E14] border border-white/10 rounded-lg text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-medium mb-1">Meta Keywords</label>
                    <input
                      type="text"
                      value={formData.metaKeywords}
                      onChange={(e) => setFormData({ ...formData, metaKeywords: e.target.value })}
                      placeholder="keyword1, keyword2, keyword3"
                      className="w-full px-3 py-1.5 bg-[#0B0E14] border border-white/10 rounded-lg text-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Meta Description</label>
                  <input
                    type="text"
                    value={formData.metaDescription}
                    onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
                    placeholder="Short 150-160 character description..."
                    className="w-full px-3 py-1.5 bg-[#0B0E14] border border-white/10 rounded-lg text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsEditorOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors disabled:opacity-50 cursor-pointer"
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
          <div className="w-full max-w-md bg-[#0B0E14] border border-white/10 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h2 className="text-base font-bold text-white">Manage Blog Categories</h2>
              <button
                onClick={() => setIsCategoryModalOpen(false)}
                className="p-1 rounded bg-white/5 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateCategory} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Category Name</label>
                <input
                  type="text"
                  required
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  placeholder="e.g. Machine Learning"
                  className="w-full px-3 py-2 bg-[#121722] border border-white/10 rounded-xl text-white"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-colors cursor-pointer"
              >
                Add Category
              </button>
            </form>

            <div className="divide-y divide-white/5 max-h-56 overflow-y-auto text-xs pt-2">
              {categories.map((cat) => (
                <div key={cat.id} className="py-2.5 flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-white">{cat.name}</span>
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
