'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-green-900 text-white shadow-md">
      <nav className="container mx-auto flex items-center justify-between py-4 px-6">
        <Link href="/">
          <h2>FlavorAI</h2>
        </Link>

        <ul className="flex space-x-6 text-lg">
          <li>
            <Link href="/recipes">
              <h2 className="hover:text-green-300 transition-colors">Recipes</h2>
            </Link>
          </li>
          <li>
            <Link href="/login">
              <h2 className="hover:text-green-300 transition-colors">Login</h2>
            </Link>
          </li>
          <li>
            <Link href="/register">
              <h2 className="hover:text-green-300 transition-colors">Register</h2>
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
