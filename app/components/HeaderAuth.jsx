'use client';

import Link from 'next/link';
import { useRouter } from 'next/router';

import {useAuthStore} from '../store/auth'

export default function HeaderAuth() {
  const router = useRouter();
  const { logout, user } = useAuthStore();
  return (
    <header className="bg-green-900 text-white shadow-md">
      <nav className="container mx-auto flex items-center justify-between py-4 px-6">
        <Link href="/">
          <span className="text-2xl font-bold tracking-wide cursor-pointer hover:text-green-300 transition-colors">
            FlavorAI
          </span>
        </Link>

        <ul className="flex items-center space-x-8 text-lg">
          <li>
            <Link href="/recipes">
              <span className="hover:text-green-300 cursor-pointer transition-colors">
                Recipes
              </span>
            </Link>
          </li>

          <li className="flex flex-col text-right">
            <span className="font-semibold">{user?.name ?? 'Guest'}</span>
            <span className="text-sm text-green-300">{user?.email ?? ''}</span>
          </li>

          <li>
          <Link href="/me">
              <span className="hover:text-green-300 cursor-pointer transition-colors">
                Profile
              </span>
            </Link>
        </li>
        
          <li>
            <button
              onClick={(e) => {
                logout();
                router.push('/');
              }}
              className="bg-red-600 hover:bg-red-700 transition-colors px-4 py-2 rounded-md text-white font-semibold"
              type="button"
            >
              Logout
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
