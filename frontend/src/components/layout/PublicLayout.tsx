import { useEffect, useId, useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';

import { APP_DESCRIPTION, APP_NAME, APP_TAGLINE } from '../../config/branding';
import { PUBLIC_NAV } from '../../features/auth/nav';
import { Button } from '../ui';
import { useDocumentMeta } from '../seo/useDocumentMeta';

export function PublicLayout() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return undefined;
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <div className="flex min-h-screen flex-col bg-background text-text">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <header className="sticky top-0 z-30 border-b border-border/80 bg-surface/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/" className="group flex min-h-11 items-center gap-2.5" aria-label={`${APP_NAME} home`}>
            <img src="/favicon.svg" alt="" className="h-8 w-8 rounded-md" width={32} height={32} />
            <span className="text-lg font-bold tracking-tight text-primary sm:text-xl">{APP_NAME}</span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {PUBLIC_NAV.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  [
                    'rounded-md px-3.5 py-2 text-sm font-medium transition',
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-text-muted hover:bg-primary-light hover:text-primary',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/login" className="ml-2">
              <Button size="sm">Staff login</Button>
            </Link>
          </nav>

          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-primary lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        {open ? (
          <div className="border-t border-border bg-surface lg:hidden" id={menuId}>
            <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6" aria-label="Mobile">
              {PUBLIC_NAV.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    [
                      'rounded-md px-4 py-3 text-base font-medium',
                      isActive ? 'bg-primary text-white' : 'text-text hover:bg-primary-light',
                    ].join(' ')
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="mt-1 rounded-md bg-primary px-4 py-3 text-base font-semibold text-white"
              >
                Staff login
              </Link>
            </nav>
          </div>
        ) : null}
      </header>

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <footer className="mt-auto border-t border-border bg-primary-dark text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <img src="/favicon.svg" alt="" className="h-8 w-8 rounded-md" width={32} height={32} />
              <div className="text-lg font-bold">{APP_NAME}</div>
            </div>
            <p className="mt-2 text-sm text-white/70">{APP_TAGLINE}</p>
            <p className="mt-1 text-sm text-white/55">{APP_DESCRIPTION}</p>
          </div>
          <nav aria-label="Footer">
            <div className="text-xs font-semibold uppercase tracking-[.14em] text-white/45">Explore</div>
            <ul className="mt-3 space-y-2 text-sm">
              {PUBLIC_NAV.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="text-white/80 hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <div className="text-xs font-semibold uppercase tracking-[.14em] text-white/45">Operations</div>
            <p className="mt-3 text-sm text-white/70">Staff and POS access for franchise operations.</p>
            <p className="mt-6 text-xs text-white/40">
              <Link to="/login" className="hover:text-white/70">
                Staff / POS Login
              </Link>
            </p>
          </div>
        </div>
        <div className="border-t border-white/10 px-4 py-4 text-center text-[11px] text-white/35 sm:px-6">
          {APP_NAME}. {APP_TAGLINE}.
        </div>
      </footer>
    </div>
  );
}

export function PublicPageMeta({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  useDocumentMeta(title, description);
  return null;
}
