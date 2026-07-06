import Link from 'next/link';
import { LayoutDashboard, ListChecks } from 'lucide-react';

export default function Header() {
  return (
    <header className="border-b border-[var(--card-border)] bg-[var(--card)]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/dashboard" className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-600 sm:text-base">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-sm">
            <LayoutDashboard className="h-5 w-5" />
          </span>
          <span>TaskFlow</span>
        </Link>

       

        <div className="flex items-center gap-3 text-sm">
         
          <Link
            href="/"
            className="inline-flex items-center rounded-full border border-blue-600 px-4 py-2 text-blue-600 transition hover:bg-blue-50"
          >
            Logout
          </Link>
        </div>
      </div>
    </header>
  );
}
