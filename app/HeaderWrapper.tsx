'use client';

import { useAuthStore } from '@/app/store/auth';
import Header from './components/Header';
import HeaderAuth from './components/HeaderAuth';

export default function HeaderWrapper() {
  const { isLoggedIn } = useAuthStore();

  if (isLoggedIn) {
    return <HeaderAuth />;
  }

  return <Header />;
}
