import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

import { APP_DESCRIPTION, APP_NAME, APP_TAGLINE } from '../../config/branding';

export function AuthShell({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-2">
      <aside className="relative hidden overflow-hidden bg-primary-dark p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <Link to="/" className="inline-flex items-center gap-3 text-white">
          <img src="/favicon.svg" alt="" className="h-10 w-10 rounded-lg" width={40} height={40} />
          <span className="text-xl font-bold tracking-tight">{APP_NAME}</span>
        </Link>
        <div className="max-w-md">
          <p className="text-xs font-semibold uppercase tracking-[.2em] text-accent">{APP_TAGLINE}</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight">Run your franchise smarter</h1>
          <p className="mt-4 text-sm leading-relaxed text-white/70">{APP_DESCRIPTION}</p>
          <ul className="mt-8 space-y-3 text-sm text-white/80">
            <li className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
              Point of sale and GST-ready billing
            </li>
            <li className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
              Catalogues, outlets, and franchise operations
            </li>
            <li className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
              Role-based access for admins, owners, and staff
            </li>
          </ul>
        </div>
        <p className="text-xs text-white/40">Staff and POS access only.</p>
      </aside>

      <div className="flex items-center justify-center p-5">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center justify-center gap-3 lg:hidden">
            <img src="/favicon.svg" alt="" className="h-9 w-9 rounded-lg" width={36} height={36} />
            <div>
              <div className="text-lg font-bold text-primary">{APP_NAME}</div>
              <div className="text-[11px] uppercase tracking-[.16em] text-text-muted">{APP_TAGLINE}</div>
            </div>
          </div>
          <div className="rounded-lg border border-border bg-surface p-7 shadow-[var(--shadow-elevated)]">
            <h1 className="mb-6 text-xl font-bold text-text">{title}</h1>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
