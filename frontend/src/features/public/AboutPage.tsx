import { Link } from 'react-router-dom';

import { PublicPageMeta } from '../../components/layout/PublicLayout';
import { Button } from '../../components/ui';
import { APP_NAME } from '../../config/branding';

export function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <PublicPageMeta title={`About | ${APP_NAME}`} />
      <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#1A7A4A]">The platform</p>
      <h1 className="mt-2 font-serif text-4xl font-bold text-[#0D4F2E]">About {APP_NAME}</h1>
      <p className="mt-4 text-lg leading-relaxed text-[#4A4A46]">
        {APP_NAME} is a multi-outlet point-of-sale and franchise operations platform designed to
        help businesses manage their outlets, products, billing, sales, and day-to-day operations
        from one system.
      </p>

      <section className="mt-10 rounded-3xl bg-white px-6 py-8 shadow-[0_8px_30px_rgba(13,79,46,0.05)]">
        <h2 className="font-serif text-2xl font-bold text-[#0D4F2E]">What {APP_NAME} does</h2>
        <p className="mt-3 leading-relaxed text-[#4A4A46]">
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
          <article key={card.title} className="rounded-2xl border border-[#E0DDD5] bg-white px-5 py-6">
            <h2 className="font-serif text-xl font-bold text-[#1A1A18]">{card.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4A4A46]">{card.body}</p>
          </article>
        ))}
      </section>

      <p className="mt-10 text-sm text-[#8A8A84]">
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
