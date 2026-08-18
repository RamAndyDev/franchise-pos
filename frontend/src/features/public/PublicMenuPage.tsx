import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';

import { PublicPageMeta } from '../../components/layout/PublicLayout';
import { EmptyState, ErrorBanner, LoadingBlock } from '../../components/ui';
import { APP_NAME } from '../../config/branding';
import { fetchPublicCategories, fetchPublicProducts } from '../../lib/publicApi';
import { apiErrorMessage } from '../franchises/status';
import { ProductImage } from '../products/ProductImage';
import { categoryColor } from '../products/categoryColors';

export function PublicMenuPage() {
  const [category, setCategory] = useState('All');
  const categoriesQuery = useQuery({
    queryKey: ['public-categories'],
    queryFn: fetchPublicCategories,
  });
  const productsQuery = useQuery({
    queryKey: ['public-products'],
    queryFn: fetchPublicProducts,
  });

  const chips = useMemo(() => {
    const names = (categoriesQuery.data?.items ?? []).map((row) => row.name);
    return ['All', ...names];
  }, [categoriesQuery.data]);

  const visible = useMemo(() => {
    const items = productsQuery.data?.items ?? [];
    if (category === 'All') return items;
    return items.filter((item) => item.category_name === category);
  }, [productsQuery.data, category]);

  const loading = categoriesQuery.isLoading || productsQuery.isLoading;
  const error = categoriesQuery.error || productsQuery.error;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
      <PublicPageMeta title={`Catalogue | ${APP_NAME}`} />
      <p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">Product catalogue</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-primary">Menu</h1>
      <p className="mt-3 max-w-2xl text-text-muted">
        Explore products available across participating franchise outlets.
      </p>

      {loading ? <div className="mt-8"><LoadingBlock label="Loading menu…" /></div> : null}
      {error ? (
        <div className="mt-8">
          <ErrorBanner message={apiErrorMessage(error, 'Unable to load the public menu.')} />
        </div>
      ) : null}

      {!loading && !error ? (
        <>
          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Product categories">
            {chips.map((chip) => {
              const selected = category === chip;
              const color = chip === 'All' ? '#1E2A5A' : categoryColor(chip);
              return (
                <button
                  key={chip}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setCategory(chip)}
                  className="min-h-11 rounded-md px-4 text-sm font-semibold transition"
                  style={{
                    background: selected ? color : 'transparent',
                    color: selected ? '#fff' : '#667085',
                    border: selected ? 'none' : '1px solid #E5E7EB',
                  }}
                >
                  {chip}
                </button>
              );
            })}
          </div>

          {!visible.length ? (
            <div className="mt-10">
              <EmptyState title="Catalogue coming soon" hint="Active products will appear here." />
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visible.map((product) => {
                const color = categoryColor(product.category_name);
                return (
                  <article
                    key={product.id}
                    className="overflow-hidden rounded-lg border border-border bg-surface shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-elevated)]"
                  >
                    <div className="aspect-[4/3] bg-background">
                      <ProductImage
                        src={product.image_url}
                        alt={product.name}
                        size="auto"
                        className="h-full w-full rounded-none object-cover"
                      />
                    </div>
                    <div className="border-t-2 px-4 py-4" style={{ borderColor: color }}>
                      <p className="text-[11px] font-semibold uppercase tracking-[.12em] text-text-muted">
                        {product.category_name}
                      </p>
                      <h2 className="mt-1 text-lg font-semibold text-text">{product.name}</h2>
                      {product.description ? (
                        <p className="mt-1 text-sm leading-relaxed text-text-muted">{product.description}</p>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      ) : null}
    </div>
  );
}
