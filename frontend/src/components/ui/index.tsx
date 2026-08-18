import type {
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'success' | 'ghost' | 'muted' | 'onDark';
  size?: 'sm' | 'md';
};

export function Button({
  children,
  className = '',
  variant = 'primary',
  size = 'md',
  type = 'button',
  ...props
}: BtnProps) {
  const base =
    'inline-flex items-center justify-center rounded-md font-semibold transition duration-150 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-55 disabled:active:scale-100';
  const sizes = size === 'sm' ? 'min-h-8 px-3 py-1.5 text-[13px]' : 'min-h-10 px-4 py-2 text-[13px]';
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary-dark',
    secondary: 'border border-border bg-surface text-text hover:bg-background',
    outline: 'border border-primary bg-transparent text-primary hover:bg-primary-light',
    danger: 'bg-error text-white hover:bg-[#b91c1c]',
    success: 'bg-success text-white hover:bg-[#15803d]',
    ghost: 'bg-transparent text-text-muted hover:bg-background hover:text-text',
    muted: 'border border-border bg-surface text-text-muted hover:bg-background hover:text-text',
    onDark:
      'bg-white text-primary hover:bg-primary-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
  }[variant];

  return (
    <button type={type} className={`${base} ${sizes} ${variants} ${className}`} {...props}>
      {children}
    </button>
  );
}

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export function Field({ label, error, className = '', id, ...props }: FieldProps) {
  const fieldId = id ?? props.name;
  return (
    <label className="mb-3 block">
      <span className="ui-label">{label}</span>
      <input
        id={fieldId}
        className={`ui-input ${error ? 'border-error' : ''} ${className}`}
        {...props}
      />
      {error ? <span className="mt-1 block text-xs text-error">{error}</span> : null}
    </label>
  );
}

type SelectFieldProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  error?: string;
  children: ReactNode;
};

export function SelectField({ label, error, children, className = '', id, ...props }: SelectFieldProps) {
  const fieldId = id ?? props.name;
  return (
    <label className="mb-3 block">
      <span className="ui-label">{label}</span>
      <select
        id={fieldId}
        className={`ui-input ${error ? 'border-error' : ''} ${className}`}
        {...props}
      >
        {children}
      </select>
      {error ? <span className="mt-1 block text-xs text-error">{error}</span> : null}
    </label>
  );
}

type TextareaFieldProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: string;
};

export function TextareaField({ label, error, className = '', id, ...props }: TextareaFieldProps) {
  const fieldId = id ?? props.name;
  return (
    <label className="mb-3 block">
      <span className="ui-label">{label}</span>
      <textarea
        id={fieldId}
        className={`ui-input min-h-[96px] ${error ? 'border-error' : ''} ${className}`}
        {...props}
      />
      {error ? <span className="mt-1 block text-xs text-error">{error}</span> : null}
    </label>
  );
}

export function Badge({
  children,
  tone = 'green',
}: {
  children: ReactNode;
  tone?: 'green' | 'orange' | 'navy' | 'muted' | 'red' | 'amber';
}) {
  const colors = {
    green: 'bg-success-light text-success',
    orange: 'bg-warning-light text-warning',
    navy: 'bg-primary-light text-primary',
    muted: 'bg-background text-text-muted',
    red: 'bg-error-light text-error',
    amber: 'bg-warning-light text-warning',
  }[tone];
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold tracking-[.04em] ${colors}`}
    >
      {children}
    </span>
  );
}

export function PageHeader({
  title,
  subtitle,
  actions,
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1 className="ui-page-title">{title}</h1>
        {subtitle ? <p className="mt-1 text-sm text-text-muted">{subtitle}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

export function Modal({
  title,
  children,
  onClose,
  wide = false,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
  wide?: boolean;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary-dark/50 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`max-h-[90vh] w-full overflow-auto rounded-lg bg-surface shadow-[var(--shadow-elevated)] ${
          wide ? 'max-w-[660px]' : 'max-w-[420px]'
        }`}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-surface px-5 py-4">
          <h2 className="text-[15px] font-bold text-text">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-md text-xl leading-none text-text-muted hover:bg-background hover:text-text"
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <div className="px-5 py-4">{children}</div>
      </div>
    </div>
  );
}

export function EmptyState({
  title,
  hint,
  action,
}: {
  title: string;
  hint?: string;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-dashed border-border bg-surface px-6 py-12 text-center">
      <p className="font-semibold text-text">{title}</p>
      {hint ? <p className="mt-1 text-sm text-text-muted">{hint}</p> : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function ErrorBanner({ message }: { message: string }) {
  return (
    <div className="rounded-md border border-error/20 bg-error-light px-4 py-3 text-sm text-error" role="alert">
      {message}
    </div>
  );
}

export function SuccessBanner({ message }: { message: string }) {
  return (
    <div className="rounded-md border border-success/20 bg-success-light px-4 py-3 text-sm text-success" role="status">
      {message}
    </div>
  );
}

export function LoadingBlock({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface px-6 py-12 text-center">
      <div className="ui-spinner mx-auto" aria-hidden />
      <p className="mt-3 text-sm text-text-muted">{label}</p>
    </div>
  );
}

export function StatCard({
  label,
  value,
  sub,
  color = 'green',
}: {
  label: string;
  value: ReactNode;
  sub?: string;
  color?: 'green' | 'orange' | 'navy' | 'mint';
}) {
  const accent = {
    green: 'border-l-accent',
    orange: 'border-l-warning',
    navy: 'border-l-primary',
    mint: 'border-l-info',
  }[color];

  return (
    <div className={`rounded-lg border border-border border-l-[3px] bg-surface px-[18px] py-4 shadow-[var(--shadow-card)] ${accent}`}>
      <div className="mb-1 text-[11px] font-semibold uppercase tracking-[.06em] text-text-muted">{label}</div>
      <div className="text-2xl font-bold tracking-tight text-text">{value}</div>
      {sub ? <div className="mt-1 text-[11px] text-text-muted">{sub}</div> : null}
    </div>
  );
}
