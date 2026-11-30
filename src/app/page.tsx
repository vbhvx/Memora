'use client';

import { useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Dashboard } from '@/components/dashboard/Dashboard';

export default function HomePage() {
  const { user, isLoading } = useAuth();

  // Middleware serves the landing page to signed-out visitors; this covers a stale or invalid session.
  useEffect(() => {
    if (!isLoading && !user) window.location.replace('/landing/index.html');
  }, [user, isLoading]);

  if (isLoading || !user) {
    return (
      <div className="flex h-screen items-center justify-center text-slate-400">
        Loading Memora...
      </div>
    );
  }

  return <Dashboard />;
}
