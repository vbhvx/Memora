'use client';

import { useAuth } from '@/context/AuthContext';
import { Dashboard } from '@/components/dashboard/Dashboard';
import { LandingPage } from '@/components/landing/LandingPage';

export default function HomePage() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center text-slate-400">
        Loading Memora...
      </div>
    );
  }

  return user ? <Dashboard /> : <LandingPage />;
}
