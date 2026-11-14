'use client';

import React, { useState, useEffect } from 'react';
import { Settings as SettingsIcon, Shield, Server, Mail, Save, CheckCircle2, AlertCircle } from 'lucide-react';
import { apiRequest } from '../../lib/api';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setIsLoading(true);
    try {
      const data = await apiRequest('/public/settings');
      setSettings(data || {});
    } catch (err) {
      console.error('Failed to load settings:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveGeneral = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/admin/settings/general_info', {
        method: 'PATCH',
        body: JSON.stringify({ value: settings.general_info }),
      });
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2500);
    } catch (err) {
      alert('Save failed: ' + err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">System Settings & Infrastructure</h1>
          <p className="text-xs text-slate-400 mt-1">
            Global configuration for the Emperor Smart Solutions API Gateway and production services.
          </p>
        </div>

        {isSaved && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Settings Persisted</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* API Gateway Status */}
        <div className="p-5 rounded-2xl bg-[#0B0E14] border border-white/10 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">REST API Gateway</h3>
              <p className="text-[11px] text-slate-400">Backend Service Health</p>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between py-1.5 border-b border-white/5">
              <span className="text-slate-400">Host:</span>
              <span className="font-mono text-white">localhost:4000</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-white/5">
              <span className="text-slate-400">API Prefix:</span>
              <span className="font-mono text-indigo-400">/api/v1</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-white/5">
              <span className="text-slate-400">OpenAPI Docs:</span>
              <a href="http://localhost:4000/api/docs" target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline">
                /api/docs &rarr;
              </a>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-slate-400">Status:</span>
              <span className="text-emerald-400 font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Operational
              </span>
            </div>
          </div>
        </div>

        {/* Database Status */}
        <div className="p-5 rounded-2xl bg-[#0B0E14] border border-white/10 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">PostgreSQL Database</h3>
              <p className="text-[11px] text-slate-400">Container Connection</p>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between py-1.5 border-b border-white/5">
              <span className="text-slate-400">Engine:</span>
              <span className="font-mono text-white">PostgreSQL 16 Alpine</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-white/5">
              <span className="text-slate-400">Port:</span>
              <span className="font-mono text-white">5435</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-white/5">
              <span className="text-slate-400">Container:</span>
              <span className="font-mono text-emerald-400">emperor-postgres</span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-slate-400">ORM:</span>
              <span className="text-slate-200 font-medium">Prisma Client v6.4.1</span>
            </div>
          </div>
        </div>

        {/* Email & Notification Provider */}
        <div className="p-5 rounded-2xl bg-[#0B0E14] border border-white/10 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-violet-500/10 text-violet-400">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Notifications</h3>
              <p className="text-[11px] text-slate-400">Outbound Alerts</p>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between py-1.5 border-b border-white/5">
              <span className="text-slate-400">Mode:</span>
              <span className="font-mono text-white">Console / Structured Logger</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-white/5">
              <span className="text-slate-400">Sender:</span>
              <span className="font-mono text-slate-300">noreply@emperorsmartsolutions.com</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-white/5">
              <span className="text-slate-400">Admin Email:</span>
              <span className="font-mono text-slate-300">admin@emperorsmartsolutions.com</span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-slate-400">Alerts:</span>
              <span className="text-emerald-400 font-semibold">Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* General Company Information Form */}
      {settings?.general_info && (
        <form onSubmit={handleSaveGeneral} className="p-6 rounded-2xl bg-[#0B0E14] border border-white/10 space-y-4 text-xs">
          <div className="flex items-center justify-between pb-3 border-b border-white/5">
            <div>
              <h2 className="text-sm font-bold text-white">General Corporate Information</h2>
              <p className="text-xs text-slate-400 mt-0.5">Primary address, phone numbers, and operational hours.</p>
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors cursor-pointer"
            >
              Save Configuration
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Company Name</label>
              <input
                type="text"
                value={settings.general_info.companyName || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    general_info: { ...settings.general_info, companyName: e.target.value },
                  })
                }
                className="w-full px-3 py-2 bg-[#121722] border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Tagline</label>
              <input
                type="text"
                value={settings.general_info.tagline || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    general_info: { ...settings.general_info, tagline: e.target.value },
                  })
                }
                className="w-full px-3 py-2 bg-[#121722] border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Corporate Email</label>
              <input
                type="email"
                value={settings.general_info.email || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    general_info: { ...settings.general_info, email: e.target.value },
                  })
                }
                className="w-full px-3 py-2 bg-[#121722] border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Phone Number</label>
              <input
                type="text"
                value={settings.general_info.phone || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    general_info: { ...settings.general_info, phone: e.target.value },
                  })
                }
                className="w-full px-3 py-2 bg-[#121722] border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
