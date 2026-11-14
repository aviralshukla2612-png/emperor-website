'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Image as ImageIcon,
  UploadCloud,
  Search,
  Trash2,
  Copy,
  Check,
  X,
  FileImage,
  AlertCircle
} from 'lucide-react';
import { apiRequest, API_BASE_URL, getStoredTokens } from '../../lib/api';

export default function AdminMediaPage() {
  const [assets, setAssets] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [altText, setAltText] = useState('');
  const [isSavingAlt, setIsSavingAlt] = useState(false);

  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    setIsLoading(true);
    try {
      let query = `?limit=50`;
      if (search.trim()) query += `&search=${encodeURIComponent(search.trim())}`;
      const data = await apiRequest(`/admin/media${query}`);
      setAssets(data.items || []);
    } catch (err) {
      console.error('Failed to load media:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('altText', file.name.replace(/\.[^/.]+$/, ''));

      const { accessToken } = getStoredTokens();
      const res = await fetch(`${API_BASE_URL}/admin/media/upload`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${accessToken}` },
        body: formData,
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || 'Upload failed');
      }

      const uploaded = await res.json();
      setAssets((prev) => [uploaded, ...prev]);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err) {
      alert('Upload error: ' + err.message);
    } finally {
      setIsUploading(false);
    }
  };

  const openAssetDetail = (asset) => {
    setSelectedAsset(asset);
    setAltText(asset.altText || '');
  };

  const handleSaveAlt = async (e) => {
    e.preventDefault();
    if (!selectedAsset) return;
    setIsSavingAlt(true);

    try {
      const updated = await apiRequest(`/admin/media/${selectedAsset.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ altText }),
      });
      setSelectedAsset(updated);
      setAssets((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
    } catch (err) {
      alert('Failed to update alt text: ' + err.message);
    } finally {
      setIsSavingAlt(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to permanently delete this media asset?')) return;
    try {
      await apiRequest(`/admin/media/${id}`, { method: 'DELETE' });
      setAssets((prev) => prev.filter((a) => a.id !== id));
      if (selectedAsset?.id === id) setSelectedAsset(null);
    } catch (err) {
      alert('Delete failed: ' + err.message);
    }
  };

  const copyToClipboard = (url, id) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">Shared Media Library</h1>
          <p className="text-xs text-slate-400 mt-1">
            Centrally manage, optimize, and reuse visual assets across articles and portfolio showcases.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept="image/jpeg,image/png,image/webp,image/svg+xml,image/gif"
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors cursor-pointer shadow-md shadow-indigo-600/20 disabled:opacity-50 shrink-0"
          >
            <UploadCloud className="w-4 h-4" />
            <span>{isUploading ? 'Uploading Image...' : 'Upload Asset'}</span>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="p-4 rounded-2xl bg-[#0B0E14] border border-white/10 flex items-center justify-between gap-4">
        <div className="relative w-full max-w-sm">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && fetchMedia()}
            placeholder="Search by filename or alt text..."
            className="w-full pl-9 pr-4 py-1.5 bg-[#121722] border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2 pointer-events-none" />
        </div>

        <span className="text-xs text-slate-500 hidden sm:inline-block">
          {assets.length} image assets indexed
        </span>
      </div>

      {/* Media Grid */}
      {isLoading ? (
        <div className="py-20 text-center text-xs text-slate-500">
          Loading media library...
        </div>
      ) : assets.length === 0 ? (
        <div className="py-20 text-center text-xs text-slate-500 border border-dashed border-white/10 rounded-2xl">
          <FileImage className="w-10 h-10 mx-auto text-slate-600 mb-2" />
          <p>No media files uploaded yet. Click &quot;Upload Asset&quot; to begin.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
          {assets.map((asset) => (
            <div
              key={asset.id}
              onClick={() => openAssetDetail(asset)}
              className="group relative rounded-xl bg-[#0B0E14] border border-white/10 hover:border-indigo-500/40 p-2 cursor-pointer transition-all overflow-hidden flex flex-col justify-between"
            >
              <div className="aspect-square w-full rounded-lg bg-[#121722] overflow-hidden flex items-center justify-center relative">
                <img
                  src={asset.url}
                  alt={asset.altText || asset.originalName}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>

              <div className="mt-2">
                <p className="text-[11px] font-medium text-slate-200 truncate">
                  {asset.originalName}
                </p>
                <p className="text-[10px] text-slate-500 mt-0.5">
                  {formatFileSize(asset.sizeBytes)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Media Detail Modal */}
      {selectedAsset && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-[#0B0E14] border border-white/10 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h2 className="text-sm font-bold text-white truncate max-w-md">
                {selectedAsset.originalName}
              </h2>
              <button
                onClick={() => setSelectedAsset(null)}
                className="p-1 rounded bg-white/5 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Preview image */}
            <div className="w-full h-64 rounded-xl bg-[#121722] border border-white/5 flex items-center justify-center overflow-hidden p-2">
              <img
                src={selectedAsset.url}
                alt={selectedAsset.altText || ''}
                className="max-h-full max-w-full object-contain"
              />
            </div>

            {/* Metadata Info */}
            <div className="grid grid-cols-2 gap-3 text-xs p-3 rounded-xl bg-[#121722] border border-white/5">
              <div>
                <span className="text-slate-500 text-[10px] uppercase font-semibold block">File Size</span>
                <span className="text-slate-200 font-medium">{formatFileSize(selectedAsset.sizeBytes)}</span>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] uppercase font-semibold block">MIME Type</span>
                <span className="text-slate-200 font-mono text-[11px]">{selectedAsset.mimeType}</span>
              </div>
            </div>

            {/* Public URL copy field */}
            <div>
              <label className="block text-[10px] text-slate-400 uppercase font-semibold mb-1">
                Public CDN URL
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={selectedAsset.url}
                  className="w-full px-3 py-1.5 bg-[#121722] border border-white/10 rounded-lg text-xs font-mono text-slate-300 focus:outline-none select-all"
                />
                <button
                  type="button"
                  onClick={() => copyToClipboard(selectedAsset.url, selectedAsset.id)}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  {copiedId === selectedAsset.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === selectedAsset.id ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* Alt Text Form */}
            <form onSubmit={handleSaveAlt} className="space-y-3">
              <div>
                <label className="block text-[10px] text-slate-400 uppercase font-semibold mb-1">
                  Alternative Text (SEO / Accessibility)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={altText}
                    onChange={(e) => setAltText(e.target.value)}
                    placeholder="Describe image content..."
                    className="flex-1 px-3 py-1.5 bg-[#121722] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                  <button
                    type="submit"
                    disabled={isSavingAlt}
                    className="px-3 py-1.5 bg-white/10 hover:bg-white/15 text-white rounded-lg text-xs font-medium cursor-pointer"
                  >
                    {isSavingAlt ? 'Saving...' : 'Update Alt'}
                  </button>
                </div>
              </div>
            </form>

            <div className="pt-3 border-t border-white/10 flex justify-between items-center">
              <button
                type="button"
                onClick={() => handleDelete(selectedAsset.id)}
                className="px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Asset</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedAsset(null)}
                className="px-4 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 text-xs cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
