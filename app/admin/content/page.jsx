'use client';

import React, { useState, useEffect } from 'react';
import { Sliders, Save, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { apiRequest } from '../../lib/api';

export default function AdminContentPage() {
  const [settings, setSettings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [savedKey, setSavedKey] = useState(null);
  const [savingKey, setSavingKey] = useState(null);
  const [editValues, setEditValues] = useState({});

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setIsLoading(true);
    try {
      const data = await apiRequest('/admin/settings');
      setSettings(data || []);
      const map = {};
      data.forEach((s) => {
        try {
          map[s.key] = JSON.stringify(JSON.parse(s.valueJson), null, 2);
        } catch {
          map[s.key] = s.valueJson;
        }
      });
      setEditValues(map);
    } catch (err) {
      console.error('Failed to load settings:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (key) => {
    setSavingKey(key);
    try {
      const raw = editValues[key];
      let parsed;
      try {
        parsed = JSON.parse(raw);
      } catch {
        parsed = raw;
      }

      await apiRequest(`/admin/settings/${key}`, {
        method: 'PATCH',
        body: JSON.stringify({ value: parsed }),
      });

      setSavedKey(key);
      setTimeout(() => setSavedKey(null), 2500);
    } catch (err) {
      alert('Error updating content: ' + err.message);
    } finally {
      setSavingKey(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">Website Content & Settings</h1>
          <p className="text-xs text-slate-400 mt-1">
            Centrally control primary company details, social profile links, and live public website parameters.
          </p>
        </div>

        <button
          onClick={fetchSettings}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-300 transition-colors cursor-pointer shrink-0"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reload Parameters</span>
        </button>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-xs text-slate-500">
          Loading website settings...
        </div>
      ) : settings.length === 0 ? (
        <div className="py-16 text-center text-xs text-slate-500">
          No website settings found.
        </div>
      ) : (
        <div className="space-y-6">
          {settings.map((s) => (
            <div
              key={s.key}
              className="p-5 sm:p-6 rounded-2xl bg-[#0B0E14] border border-white/10 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/5">
                <div>
                  <h3 className="text-sm font-bold text-white capitalize">
                    {s.key.replace(/_/g, ' ')}
                  </h3>
                  {s.description && (
                    <p className="text-xs text-slate-400 mt-0.5">{s.description}</p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {savedKey === s.key && (
                    <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Saved!
                    </span>
                  )}
                  <button
                    onClick={() => handleSave(s.key)}
                    disabled={savingKey === s.key}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{savingKey === s.key ? 'Saving...' : 'Save Changes'}</span>
                  </button>
                </div>
              </div>

              <div>
                <textarea
                  rows={8}
                  value={editValues[s.key] || ''}
                  onChange={(e) =>
                    setEditValues({ ...editValues, [s.key]: e.target.value })
                  }
                  className="w-full p-3.5 bg-[#121722] border border-white/10 rounded-xl text-white font-mono text-xs focus:outline-none focus:border-indigo-500 leading-relaxed"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
