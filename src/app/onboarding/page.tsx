'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/components/ui/Toast';

const USE_CASES = [
  { id: 'meetings', label: 'Meeting notes', hint: 'Capture decisions and action items' },
  { id: 'study', label: 'Study and research', hint: 'Summaries you can search later' },
  { id: 'work', label: 'Work projects', hint: 'Plans, specs and checklists' },
  { id: 'personal', label: 'Personal life', hint: 'Lists, journals and reminders' },
  { id: 'ideas', label: 'Ideas', hint: 'Quick capture before they fade' },
] as const;

const STEPS = ['Welcome', 'Your notes', 'AI help'];

export default function OnboardingPage() {
  const router = useRouter();
  const toast = useToast();
  const { user, isLoading, updateProfile } = useAuth();

  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [useCases, setUseCases] = useState<string[]>([]);
  const [aiSummaries, setAiSummaries] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isLoading) return;
    if (!user) router.replace('/login');
    else if (user.onboardedAt) router.replace('/');
    else setName((prev) => prev || user.name);
  }, [user, isLoading, router]);

  if (isLoading || !user || user.onboardedAt) {
    return <div className="flex h-screen items-center justify-center text-slate-400">Loading...</div>;
  }

  const toggle = (id: string) =>
    setUseCases((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const finish = async () => {
    setSaving(true);
    try {
      await updateProfile({
        name: name.trim() || user.name,
        onboarded: true,
        preferences: { useCases: useCases as any, aiSummaries },
      });
      toast.success('Your workspace is ready.');
      router.replace('/');
    } catch (err: any) {
      toast.error(err.message || 'Could not save your setup. Try again.');
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg space-y-6">
        <ol className="flex items-center justify-center gap-2" aria-label="Setup progress">
          {STEPS.map((label, i) => (
            <li key={label} className="flex items-center gap-2 text-xs font-semibold">
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full border ${
                  i < step
                    ? 'border-black bg-black text-white'
                    : i === step
                      ? 'border-black text-black'
                      : 'border-neutral-300 text-neutral-400'
                }`}
              >
                {i < step ? <Check className="h-3 w-3" /> : i + 1}
              </span>
              <span className={i === step ? 'text-neutral-900' : 'text-neutral-400'}>{label}</span>
              {i < STEPS.length - 1 && <span className="h-px w-6 bg-neutral-300" />}
            </li>
          ))}
        </ol>

        <div className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm space-y-6">
          {step === 0 && (
            <>
              <div className="space-y-2">
                <div className="h-10 w-10 rounded-xl bg-black text-white flex items-center justify-center shadow-sm">
                  <Sparkles className="h-5 w-5" />
                </div>
                <h1 className="text-2xl font-bold tracking-tight text-neutral-900">Welcome to Memora</h1>
                <p className="text-sm text-neutral-500">
                  Two quick questions and your workspace is set up. What should we call you?
                </p>
              </div>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-neutral-700">Display name</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={100}
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2.5 text-sm outline-none focus:border-black"
                />
              </label>
            </>
          )}

          {step === 1 && (
            <>
              <div className="space-y-1">
                <h1 className="text-2xl font-bold tracking-tight text-neutral-900">What will you write?</h1>
                <p className="text-sm text-neutral-500">Pick any that fit. You can change this in Settings.</p>
              </div>
              <div className="grid gap-2">
                {USE_CASES.map((u) => {
                  const on = useCases.includes(u.id);
                  return (
                    <button
                      key={u.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(u.id)}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition ${
                        on ? 'border-black bg-neutral-50' : 'border-neutral-200 hover:border-neutral-400'
                      }`}
                    >
                      <span>
                        <span className="block text-sm font-semibold text-neutral-900">{u.label}</span>
                        <span className="block text-xs text-neutral-500">{u.hint}</span>
                      </span>
                      {on && <Check className="h-4 w-4 text-black" />}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="space-y-1">
                <h1 className="text-2xl font-bold tracking-tight text-neutral-900">Choose your AI help</h1>
                <p className="text-sm text-neutral-500">
                  AI only runs when you ask for it. This sets whether summaries are offered on each note.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={aiSummaries}
                onClick={() => setAiSummaries((v) => !v)}
                className="flex w-full items-center justify-between rounded-xl border border-neutral-200 px-4 py-3 text-left"
              >
                <span>
                  <span className="block text-sm font-semibold text-neutral-900">Offer AI summaries</span>
                  <span className="block text-xs text-neutral-500">Summaries and task extraction, on demand</span>
                </span>
                <span
                  className={`h-6 w-11 rounded-full p-0.5 transition ${aiSummaries ? 'bg-black' : 'bg-neutral-300'}`}
                >
                  <span
                    className={`block h-5 w-5 rounded-full bg-white transition-transform ${aiSummaries ? 'translate-x-5' : ''}`}
                  />
                </span>
              </button>
            </>
          )}

          <div className="flex items-center justify-between pt-2">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-black"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back
              </button>
            ) : (
              <span />
            )}
            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                disabled={step === 0 && !name.trim()}
                className="flex items-center gap-1.5 rounded-lg bg-black px-5 py-2.5 text-xs font-semibold text-white disabled:opacity-40"
              >
                Continue <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={finish}
                disabled={saving}
                className="flex items-center gap-1.5 rounded-lg bg-black px-5 py-2.5 text-xs font-semibold text-white disabled:opacity-60"
              >
                {saving ? 'Setting up...' : 'Open my workspace'} <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
