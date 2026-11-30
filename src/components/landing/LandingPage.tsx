import Link from 'next/link';
import {
  Sparkles,
  ArrowRight,
  FileText,
  Search,
  CheckSquare,
  Share2,
  History,
  Folder,
} from 'lucide-react';

const hasClerk = !!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
const signInHref = hasClerk ? '/sign-in' : '/login';
const signUpHref = hasClerk ? '/sign-up' : '/register';

const features = [
  {
    icon: FileText,
    title: 'Rich-text notes',
    body: 'A fast editor with folders, tags and pinning, so everything has a place.',
  },
  {
    icon: Sparkles,
    title: 'AI summaries & titles',
    body: 'Get a summary and a suggested title for any note in one click.',
  },
  {
    icon: CheckSquare,
    title: 'Notes into actions',
    body: 'AI pulls action items out of your notes so you can turn them into tasks.',
  },
  {
    icon: Search,
    title: 'Instant search',
    body: 'Find any note with full-text search, or jump anywhere with Cmd+K.',
  },
  {
    icon: Share2,
    title: 'Share securely',
    body: 'Share a note by link with view, comment or edit access you control.',
  },
  {
    icon: History,
    title: 'Revision history',
    body: 'Every change is saved. Compare past versions and roll back anytime.',
  },
];

const steps = [
  { n: '1', title: 'Capture', body: 'Write or import a note in seconds.' },
  { n: '2', title: 'Understand', body: 'Let AI summarize it and surface what matters.' },
  { n: '3', title: 'Act', body: 'Turn suggested action items into tasks.' },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5 font-extrabold">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-black text-white shadow-sm">
              <Sparkles className="h-4 w-4" />
            </div>
            <span className="text-xl tracking-tight">Memora</span>
          </Link>
          <nav className="flex items-center gap-2">
            <Link
              href={signInHref}
              className="rounded-lg px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
            >
              Sign in
            </Link>
            <Link
              href={signUpHref}
              className="rounded-lg bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800"
            >
              Get started
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-28">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-medium text-neutral-600">
            <Sparkles className="h-3.5 w-3.5" /> AI-powered notes & action management
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            Capture once. Find it fast. Turn it into action.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-600">
            Memora keeps your notes organized, understands them with AI, and turns what you wrote
            into tasks, so nothing gets lost.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={signUpHref}
              className="inline-flex items-center gap-2 rounded-xl bg-black px-6 py-3 text-sm font-semibold text-white hover:bg-neutral-800"
            >
              Start for free <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={signInHref}
              className="inline-flex items-center rounded-xl border border-neutral-300 px-6 py-3 text-sm font-semibold hover:bg-neutral-50"
            >
              Sign in
            </Link>
          </div>
        </section>

        <section className="border-y border-neutral-200 bg-neutral-50">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <h2 className="text-center text-3xl font-bold tracking-tight">
              Everything you need to stay on top of your notes
            </h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map(({ icon: Icon, title, body }) => (
                <div key={title} className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-black text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-2 text-sm text-neutral-600">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight">How it works</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-neutral-300 text-lg font-bold">
                  {s.n}
                </div>
                <h3 className="mt-4 font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm text-neutral-600">{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-4 pb-20 sm:px-6">
          <div className="mx-auto max-w-4xl rounded-3xl bg-black px-6 py-14 text-center text-white">
            <Folder className="mx-auto mb-4 h-8 w-8 text-neutral-400" />
            <h2 className="text-3xl font-bold tracking-tight">Ready to organize your thinking?</h2>
            <p className="mt-3 text-neutral-400">Create your free account and write your first note.</p>
            <Link
              href={signUpHref}
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-black hover:bg-neutral-200"
            >
              Get started <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-neutral-200 py-8 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} Memora
      </footer>
    </div>
  );
}
