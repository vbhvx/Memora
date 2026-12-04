'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { AppShell } from '@/components/layout/AppShell';
import { useToast } from '@/components/ui/Toast';
import {
  User as UserIcon,
  Shield,
  Sparkles,
  Lock,
  LogOut,
  Info,
} from 'lucide-react';

export default function SettingsPage() {
  const { user, isLoading, logout, updateProfile } = useAuth();
  const router = useRouter();
  const toast = useToast();
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);

  React.useEffect(() => {
    if (user) setName(user.name);
  }, [user]);

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile({ name: name.trim() });
      toast.success('Profile saved.');
    } catch (err: any) {
      toast.error(err.message || 'Could not save your profile.');
    } finally {
      setSaving(false);
    }
  };

  const setPreference = async (preferences: NonNullable<typeof user>['preferences']) => {
    try {
      await updateProfile({ preferences });
      toast.success('Preference saved.');
    } catch (err: any) {
      toast.error(err.message || 'Could not save your preference.');
    }
  };

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  if (isLoading || !user) {
    return <div className="flex h-screen items-center justify-center">Loading...</div>;
  }

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Settings & Account</h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage your profile, security preferences, and AI processing settings.
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-xs space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-2">
            <UserIcon className="h-4 w-4 text-neutral-900" />
            <span>Profile Details</span>
          </h2>
          <form onSubmit={saveProfile} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <label className="block">
              <span className="text-neutral-400 block mb-1">Full Name</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={100}
                className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm font-semibold text-neutral-900 focus:outline-none focus:ring-1 focus:ring-black"
              />
            </label>
            <div>
              <span className="text-neutral-400 block mb-1">Email Address</span>
              <span className="block py-2 font-semibold text-neutral-900 text-sm">{user.email}</span>
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={saving || !name.trim() || name.trim() === user.name}
                className="rounded-lg bg-black px-4 py-2 text-xs font-semibold text-white disabled:opacity-40"
              >
                {saving ? 'Saving...' : 'Save profile'}
              </button>
            </div>
          </form>
        </div>

        {/* Preferences */}
        <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-xs space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-neutral-900" />
            <span>Preferences</span>
          </h2>
          <label className="flex items-center justify-between gap-4 text-xs">
            <span>
              <span className="block text-sm font-semibold text-neutral-900">Offer AI summaries</span>
              <span className="block text-neutral-500">Summaries and task extraction, only when you ask.</span>
            </span>
            <input
              type="checkbox"
              checked={user.preferences?.aiSummaries ?? true}
              onChange={(e) => setPreference({ aiSummaries: e.target.checked })}
              className="h-4 w-4 accent-black"
            />
          </label>
          <label className="flex items-center justify-between gap-4 text-xs">
            <span>
              <span className="block text-sm font-semibold text-neutral-900">Default notes view</span>
              <span className="block text-neutral-500">How your notes list opens.</span>
            </span>
            <select
              value={user.preferences?.defaultView ?? 'cards'}
              onChange={(e) => setPreference({ defaultView: e.target.value as 'cards' | 'list' })}
              className="rounded-lg border border-neutral-300 px-2 py-1.5 text-xs"
            >
              <option value="cards">Cards</option>
              <option value="list">List</option>
            </select>
          </label>
        </div>

        {/* Privacy & AI Processing Notice */}
        <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-xs space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-neutral-900" />
            <span>AI Architecture & Privacy Boundaries</span>
          </h2>

          <div className="space-y-3 text-xs text-neutral-600 leading-relaxed">
            <div className="flex items-start gap-2 bg-neutral-100 p-3 rounded-lg border border-neutral-300 text-neutral-900">
              <Info className="h-4 w-4 text-neutral-800 flex-shrink-0 mt-0.5" />
              <div>
                <strong>Explicit Triggering:</strong> AI features (title suggestion, summarization,
                and task extraction) are executed strictly on user demand. Memora never sends data to
                AI models on arbitrary keystrokes.
              </div>
            </div>

            <div className="space-y-2 pt-1 text-neutral-700">
              <p>
                <strong>Server-Side Processing:</strong> Secret API keys are strictly maintained on
                the backend and never exposed to the client browser.
              </p>
              <p>
                <strong>Provider Agnostic Adapter:</strong> Supports Gemini, OpenAI, Anthropic, or
                an internal deterministic heuristic engine without external runtime dependencies.
              </p>
              <p>
                <strong>Data Retention:</strong> AI processing does not make private notes publicly
                accessible. External provider retention follows the chosen provider&apos;s API terms.
              </p>
            </div>
          </div>
        </div>

        {/* Sharing Security Model */}
        <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-xs space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-2">
            <Shield className="h-4 w-4 text-neutral-900" />
            <span>Sharing & Access Control Model</span>
          </h2>
          <div className="text-xs text-neutral-700 space-y-2 leading-relaxed">
            <p>
              <strong>Cryptographic Share Tokens:</strong> Share links utilize 256-bit cryptographically
              random tokens. The database stores only SHA-256 hashes of usable tokens, preventing
              token enumeration and database leaks.
            </p>
            <p>
              <strong>Immediate Revocation:</strong> Revoking a share link immediately rejects any subsequent
              requests from guests.
            </p>
            <p>
              <strong>Strict Guest Isolation:</strong> Guest links permit viewing or commenting solely on
              the individual shared note. Guests cannot discover the owner&apos;s other notes, folder
              hierarchy, or account data.
            </p>
          </div>
        </div>

        {/* Session & Logout */}
        <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-xs flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-neutral-900 text-sm">Account Session</h3>
            <p className="text-xs text-neutral-500">Sign out of your active session on this device.</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-neutral-800 hover:bg-neutral-100 hover:border-neutral-400 transition"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </AppShell>
  );
}

