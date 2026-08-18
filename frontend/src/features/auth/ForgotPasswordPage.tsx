import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';

import { AuthShell } from '../../components/layout/AuthShell';
import { Button, ErrorBanner, Field, SuccessBanner } from '../../components/ui';
import { useAuth } from './AuthProvider';

/** Password-reset request foundation (Supabase email recovery). */
export function ForgotPasswordPage() {
  const { requestPasswordReset } = useAuth();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    setMessage(null);
    try {
      await requestPasswordReset(email.trim());
      setMessage(
        'If an account exists for that email, a reset link has been sent. Check your inbox.',
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send reset email.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell title="Reset your password">
      <p className="mb-6 text-sm text-text-muted">
        Enter your admin or owner email. Employees do not have email recovery — ask the franchise
        owner to reset the password.
      </p>
      <form onSubmit={onSubmit}>
        {error ? (
          <div className="mb-4">
            <ErrorBanner message={error} />
          </div>
        ) : null}
        {message ? (
          <div className="mb-4">
            <SuccessBanner message={message} />
          </div>
        ) : null}

        <Field
          label="Email"
          name="email"
          required
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
        />

        <Button type="submit" disabled={submitting} className="mt-2 w-full min-h-11">
          {submitting ? 'Sending…' : 'Send reset link'}
        </Button>

        <div className="mt-5 text-center text-sm">
          <Link to="/login" className="ui-link">
            Back to sign in
          </Link>
        </div>
      </form>
    </AuthShell>
  );
}
