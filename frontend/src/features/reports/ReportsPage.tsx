import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';

import { EmptyState, ErrorBanner, LoadingBlock, StatCard } from '../../components/ui';
import {
  fetchDailyRevenue,
  fetchPaymentTotals,
  fetchProductSales,
  fetchReportSummary,
} from '../../lib/reportsApi';
import { formatINR } from '../../types/pos';
import { formatBillDateTime, paymentLabel } from '../../types/orders';
import type { ReportPeriod } from '../../types/reports';
import { apiErrorMessage } from '../franchises/status';
import { DailyRevenueChart } from './DailyRevenueChart';

export function ReportsPage() {
  const [period, setPeriod] = useState<ReportPeriod>('7d');

  const summaryQuery = useQuery({
    queryKey: ['reports-summary', period],
    queryFn: () => fetchReportSummary(period),
  });
  const dailyQuery = useQuery({
    queryKey: ['reports-daily', period],
    queryFn: () => fetchDailyRevenue(period),
  });
  const productsQuery = useQuery({
    queryKey: ['reports-products', period],
    queryFn: () => fetchProductSales(period),
  });
  const paymentsQuery = useQuery({
    queryKey: ['reports-payments', period],
    queryFn: () => fetchPaymentTotals(period),
  });

  const loading =
    summaryQuery.isLoading || dailyQuery.isLoading || productsQuery.isLoading || paymentsQuery.isLoading;
  const error = summaryQuery.error || dailyQuery.error || productsQuery.error || paymentsQuery.error;
  const summary = summaryQuery.data;
  const products = productsQuery.data?.items ?? [];
  const payments = paymentsQuery.data?.items ?? [];
  const recentBills = summary?.recent_bills ?? [];

  return (
    <div className="mx-auto max-w-[860px]">
      <div className="mb-3.5 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-text">Sales Reports</h1>
          <p className="text-xs text-text-muted">Performance overview</p>
        </div>
        <select
          aria-label="Report period"
          value={period}
          onChange={(event) => setPeriod(event.target.value as ReportPeriod)}
          className="ui-input w-auto min-h-9 px-2.5 py-1.5 text-xs"
        >
          <option value="today">Today</option>
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
        </select>
      </div>

      {loading ? <LoadingBlock label="Loading reports…" /> : null}
      {error ? <ErrorBanner message={apiErrorMessage(error, 'Unable to load reports.')} /> : null}

      {!loading && !error && summary ? (
        <>
          <div className="mb-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <StatCard label="Revenue" value={formatINR(summary.revenue)} color="green" />
            <StatCard label="Orders" value={summary.orders} color="orange" />
            <StatCard label="Avg Order" value={formatINR(summary.avg_order)} color="navy" />
            <StatCard label="Items Sold" value={summary.items_sold} color="mint" />
          </div>

          <div className="mb-3">
            <DailyRevenueChart items={dailyQuery.data?.items ?? []} />
          </div>

          <div className="grid gap-2.5 md:grid-cols-2">
            <div className="ui-card p-3.5">
              <div className="mb-2.5 text-[13px] font-semibold text-text">Top Products</div>
              {products.length === 0 ? (
                <p className="text-xs text-text-muted">No sales yet</p>
              ) : (
                products.map((product, index) => (
                  <div
                    key={product.product_name}
                    className="flex items-center gap-2 border-b border-border py-1.5 last:border-b-0"
                  >
                    <div
                      className={`flex h-[18px] w-[18px] items-center justify-center rounded-full text-[9px] font-bold ${
                        index < 3 ? 'bg-primary text-white' : 'bg-primary-light text-text-muted'
                      }`}
                    >
                      {index + 1}
                    </div>
                    <div className="flex-1 text-xs text-text">{product.product_name}</div>
                    <div className="text-[10px] text-text-muted">{product.quantity}</div>
                    <div className="text-xs font-semibold text-accent">{formatINR(product.revenue)}</div>
                  </div>
                ))
              )}
            </div>

            <div className="flex flex-col gap-2.5">
              <div className="ui-card p-3.5">
                <div className="mb-2 text-[13px] font-semibold text-text">Payment Methods</div>
                {payments.map((row) => (
                  <div
                    key={row.payment_method}
                    className="flex justify-between border-b border-border py-1.5 text-xs last:border-b-0"
                  >
                    <span className="text-text-muted">{paymentLabel(row.payment_method)}</span>
                    <span className="font-semibold text-text">{formatINR(row.amount)}</span>
                  </div>
                ))}
              </div>

              <div className="ui-card p-3.5">
                <div className="mb-2 text-[13px] font-semibold text-text">Recent Bills</div>
                {recentBills.length === 0 ? (
                  <p className="text-xs text-text-muted">No bills yet</p>
                ) : (
                  recentBills.map((bill) => {
                    const when = formatBillDateTime(bill.completed_at);
                    return (
                      <Link
                        key={bill.id}
                        to={`/bills/${bill.id}`}
                        className="flex justify-between border-b border-border py-1.5 text-[11px] last:border-b-0 hover:bg-background"
                      >
                        <div>
                          <span className="font-semibold text-text">{bill.bill_number}</span>
                          <span className="ml-1.5 text-text-muted">{when.time}</span>
                        </div>
                        <span className="font-semibold text-accent">{formatINR(bill.total_amount)}</span>
                      </Link>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </>
      ) : null}

      {!loading && !error && !summary ? <EmptyState title="No report data" /> : null}
    </div>
  );
}
