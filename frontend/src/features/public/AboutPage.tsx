import { Link } from 'react-router-dom';

import { PublicPageMeta } from '../../components/layout/PublicLayout';
import { Button } from '../../components/ui';
import { APP_NAME } from '../../config/branding';

export function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <PublicPageMeta title={`About | ${APP_NAME}`} />
      <p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">The platform</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-primary">About {APP_NAME}</h1>
      <p className="mt-4 text-lg leading-relaxed text-text-muted">
        {APP_NAME} is a multi-outlet point-of-sale and franchise operations platform designed to
        help businesses manage their outlets, products, billing, sales, and day-to-day operations
        from one system.
      </p>

      <section className="ui-card mt-10 px-6 py-8">
        <h2 className="text-2xl font-semibold text-primary">What {APP_NAME} does</h2>
        <p className="mt-3 leading-relaxed text-text-muted">
          Use one system for product catalogues, menus, GST-ready billing, sales visibility, and
          franchise operational audits across participating outlets.
        </p>
      </section>

      <section className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          { title: 'Multi-outlet management', body: 'Coordinate products, menus, and operations across franchise outlets.' },
          { title: 'GST-ready billing', body: 'Fast POS billing with GST support for day-to-day sales.' },
          { title: 'Sales and reporting', body: 'Review performance and support franchise operational audits.' },
        ].map((card) => (
          <article key={card.title} className="ui-card px-5 py-6">
            <h2 className="text-lg font-semibold text-text">{card.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-muted">{card.body}</p>
          </article>
        ))}
      </section>

      <p className="mt-10 text-sm text-text-muted">
        Additional product details can be added here as they are confirmed.
      </p>

      <div className="mt-8">
        <Link to="/contact">
          <Button className="min-h-11">Contact {APP_NAME}</Button>
        </Link>
      </div>
    </div>
  );
}
