'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Dashboard } from '@/components/dashboard/Dashboard';

export default function HomePage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  // Middleware serves the landing page to signed-out visitors; this covers a stale or invalid session.
  useEffect(() => {
    if (!isLoading && !user) window.location.replace('/landing/index.html');
  }, [user, isLoading]);

  // New accounts finish setup once before reaching the dashboard.
  useEffect(() => {
    if (!isLoading && user && !user.onboardedAt) router.replace('/onboarding');
  }, [user, isLoading, router]);

  if (isLoading || !user || !user.onboardedAt) {
    return (
      <div className="flex h-screen items-center justify-center text-slate-400">
        Loading Memora...
      </div>
    );
  }

  return <Dashboard />;
}
