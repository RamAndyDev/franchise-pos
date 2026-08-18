import { Button } from '../../components/ui';
import type { PosCartLine, PosOffer, PosPaymentMethod } from '../../types/pos';
import { formatINR, previewTotals } from '../../types/pos';

const PAYMENTS: { id: PosPaymentMethod; label: string }[] = [
  { id: 'UPI', label: 'UPI' },
  { id: 'CASH', label: 'Cash' },
  { id: 'CARD', label: 'Card' },
];

export function CartPanel({
  cashierName,
  franchiseName,
  lines,
  gstRate,
  offers,
  selectedOfferId,
  paymentMethod,
  phone,
  success,
  onIncrease,
  onDecrease,
  onRemove,
  onClear,
  onSelectOffer,
  onPaymentMethod,
  onPhone,
  onCheckout,
}: {
  cashierName: string;
  franchiseName: string;
  lines: PosCartLine[];
  gstRate: number | null;
  offers: PosOffer[];
  selectedOfferId: string | null;
  paymentMethod: PosPaymentMethod;
  phone: string;
  success: string | null;
  onIncrease: (productId: string) => void;
  onDecrease: (productId: string) => void;
  onRemove: (productId: string) => void;
  onClear: () => void;
  onSelectOffer: (offerId: string | null) => void;
  onPaymentMethod: (method: PosPaymentMethod) => void;
  onPhone: (value: string) => void;
  onCheckout: () => void;
}) {
  const selectedOffer = offers.find((offer) => offer.id === selectedOfferId) ?? null;
  const discountPercent = selectedOffer?.discount_value ?? 0;
  const totals = previewTotals(lines, discountPercent, gstRate);

  return (
    <aside className="flex max-h-[46vh] w-full flex-col overflow-hidden border-t border-border bg-surface lg:max-h-none lg:h-full lg:w-[320px] lg:shrink-0 lg:border-l lg:border-t-0">
      <div className="shrink-0 bg-primary-dark px-3.5 py-3 text-white">
        <div className="flex items-center justify-between gap-2">
          <div className="text-[13px] font-bold">Current Bill</div>
          {lines.length ? (
            <button
              type="button"
              onClick={onClear}
              className="min-h-11 px-2 text-[12px] text-white/55 hover:text-white lg:min-h-0 lg:text-[10px]"
            >
              Clear
            </button>
          ) : null}
        </div>
        <div className="mt-0.5 text-[10px] text-white/55">
          {cashierName} · {franchiseName}
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-2.5 py-1.5">
        {!lines.length ? (
          <div className="px-3.5 py-7 text-center text-text-muted">
            <div className="text-[13px] font-medium text-text">Cart is empty</div>
            <div className="mt-1 text-[12px]">Add items from the menu</div>
          </div>
        ) : null}
        {lines.map((line) => (
          <div
            key={line.product_id}
            className="flex items-center gap-1.5 border-b border-border py-1.5"
          >
            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-medium text-text">{line.name}</div>
              <div className="text-[10px] text-text-muted">{formatINR(line.selling_price)} each</div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onDecrease(line.product_id)}
                className="flex h-11 w-11 items-center justify-center rounded-md border border-border bg-background text-[16px] lg:h-8 lg:w-8 lg:text-[13px]"
                aria-label={`Decrease ${line.name}`}
              >
                −
              </button>
              <span className="w-[22px] text-center text-[13px] font-semibold">{line.quantity}</span>
              <button
                type="button"
                onClick={() => onIncrease(line.product_id)}
                className="flex h-11 w-11 items-center justify-center rounded-md border border-accent bg-accent-light text-[16px] text-accent lg:h-8 lg:w-8 lg:text-[13px]"
                aria-label={`Increase ${line.name}`}
              >
                +
              </button>
            </div>
            <div className="min-w-[38px] text-right text-[12px] font-semibold text-text">
              {formatINR(line.selling_price * line.quantity)}
            </div>
            <button
              type="button"
              onClick={() => onRemove(line.product_id)}
              className="flex h-11 w-11 items-center justify-center text-[18px] text-text-muted hover:text-error lg:h-auto lg:w-auto lg:text-[10px]"
              aria-label={`Remove ${line.name}`}
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <div className="shrink-0 border-t border-border px-2.5 pb-2.5 pt-2">
        {offers.length ? (
          <>
            <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-[.06em] text-text-muted">
              Available Offers
            </div>
            <div className="mb-2 space-y-1.5">
              {offers.map((offer) => {
                const selected = selectedOfferId === offer.id;
                return (
                  <div
                    key={offer.id}
                    className="rounded-md border px-2 py-1.5"
                    style={{
                      borderColor: selected ? '#635BFF' : '#E5E7EB',
                      background: selected ? '#F0EEFF' : '#fff',
                    }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-[12px] font-semibold text-text">{offer.name}</div>
                        <div className="text-[10px] font-semibold text-accent">
                          {Number(offer.discount_value).toFixed(0)}% OFF
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectOffer(selected ? null : offer.id)}
                        className="min-h-11 shrink-0 rounded-md px-3 text-[12px] font-semibold lg:min-h-0 lg:px-2 lg:py-0.5 lg:text-[9px]"
                        aria-label={selected ? `Remove ${offer.name}` : `Apply ${offer.name}`}
                        style={{
                          background: selected ? '#635BFF' : 'transparent',
                          color: selected ? '#fff' : '#635BFF',
                          border: '1px solid #635BFF',
                        }}
                      >
                        {selected ? 'Applied' : 'Apply'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        ) : null}

        <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-[.06em] text-text-muted">
          Payment
        </div>
        <div className="mb-2 flex gap-1">
          {PAYMENTS.map((method) => {
            const selected = paymentMethod === method.id;
            return (
              <button
                key={method.id}
                type="button"
                onClick={() => onPaymentMethod(method.id)}
                className="min-h-11 flex-1 rounded-md px-1 text-[12px] font-semibold lg:min-h-0 lg:py-1.5 lg:text-[11px]"
                style={{
                  border: `1px solid ${selected ? '#635BFF' : '#E5E7EB'}`,
                  background: selected ? '#F0EEFF' : '#fff',
                  color: selected ? '#1E2A5A' : '#667085',
                }}
              >
                {method.label}
              </button>
            );
          })}
        </div>
        <input
          placeholder="Customer phone (optional)"
          value={phone}
          onChange={(e) => onPhone(e.target.value)}
          className="ui-input mb-2 lg:py-1.5 lg:text-[11px]"
        />

        <div className="mb-2 rounded-md bg-background px-2.5 py-2">
          <div className="mb-0.5 flex justify-between text-[12px] text-text-muted">
            <span>Subtotal</span>
            <span>{formatINR(totals.subtotal)}</span>
          </div>
          {selectedOffer ? (
            <div className="mb-0.5 text-[11px] text-accent">
              {selectedOffer.name} · {Number(selectedOffer.discount_value).toFixed(0)}% OFF
            </div>
          ) : null}
          <div className="mb-0.5 flex justify-between text-[12px] text-accent">
            <span>Discount</span>
            <span>{totals.discount > 0 ? `−${formatINR(totals.discount)}` : formatINR(0)}</span>
          </div>
          <div className="mb-0.5 flex justify-between text-[12px] text-text-muted">
            <span>Taxable Amount</span>
            <span>{formatINR(totals.taxable)}</span>
          </div>
          <div className="mb-0.5 flex justify-between text-[12px] text-text-muted">
            <span>CGST @ {gstRate == null ? '—' : `${totals.cgstRate.toFixed(2)}%`}</span>
            <span>{gstRate == null ? '—' : formatINR(totals.cgst)}</span>
          </div>
          <div className="mb-0.5 flex justify-between text-[12px] text-text-muted">
            <span>SGST @ {gstRate == null ? '—' : `${totals.sgstRate.toFixed(2)}%`}</span>
            <span>{gstRate == null ? '—' : formatINR(totals.sgst)}</span>
          </div>
          <div className="mb-0.5 flex justify-between text-[12px] text-text-muted">
            <span>Total GST</span>
            <span>{gstRate == null ? '—' : formatINR(totals.gst)}</span>
          </div>
          <div className="mt-0.5 flex justify-between border-t border-border pt-1 text-[16px] font-bold text-text">
            <span>Total</span>
            <span className="text-primary">{formatINR(totals.total)}</span>
          </div>
        </div>

        {gstRate == null ? (
          <div className="mb-2 rounded-md bg-error-light px-2.5 py-1.5 text-center text-[12px] text-error">
            GST is not configured. Billing is unavailable.
          </div>
        ) : null}
        {success ? (
          <div className="mb-2 rounded-md bg-success-light px-2.5 py-1.5 text-center text-[12px] font-semibold text-success">
            {success}
          </div>
        ) : null}
        <Button
          className="min-h-11 w-full py-2.5 text-[14px]"
          disabled={!lines.length || gstRate == null}
          onClick={onCheckout}
        >
          Bill & Print Receipt
        </Button>
      </div>
    </aside>
  );
}
