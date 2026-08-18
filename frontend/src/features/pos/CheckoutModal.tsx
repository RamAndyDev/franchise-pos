import { Button } from '../../components/ui';
import type { PosPaymentMethod } from '../../types/pos';
import { formatINR } from '../../types/pos';

const METHOD_LABEL: Record<PosPaymentMethod, string> = {
  UPI: 'UPI',
  CASH: 'Cash',
  CARD: 'Card',
};

export function CheckoutModal({
  total,
  paymentMethod,
  submitting,
  error,
  onConfirm,
  onClose,
}: {
  total: number;
  paymentMethod: PosPaymentMethod;
  submitting: boolean;
  error: string | null;
  onConfirm: () => void;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary-dark/50 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Confirm payment"
        className="w-full max-w-[420px] rounded-lg bg-surface shadow-[var(--shadow-elevated)]"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="text-[15px] font-bold text-text">Confirm payment</h2>
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="flex h-9 w-9 items-center justify-center rounded-md text-[22px] leading-none text-text-muted hover:bg-background hover:text-text"
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <div className="px-5 py-4">
          <p className="text-sm text-text-muted">
            Confirm {METHOD_LABEL[paymentMethod]} payment of{' '}
            <span className="font-semibold text-text">{formatINR(total)}</span>?
          </p>
          <p className="mt-2 text-[12px] text-text-muted">
            The order will be completed and a thermal receipt will open for printing.
          </p>
          {error ? (
            <div className="mt-3 rounded-md bg-error-light px-3 py-2 text-[12px] text-error">
              {error}
            </div>
          ) : null}
          <div className="mt-5 flex flex-col-reverse justify-end gap-2 sm:flex-row">
            <Button variant="muted" className="min-h-11" onClick={onClose} disabled={submitting}>
              Cancel
            </Button>
            <Button className="min-h-11" onClick={onConfirm} disabled={submitting}>
              {submitting ? 'Completing…' : 'Confirm payment'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
