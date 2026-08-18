import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { AuthShell } from '../../components/layout/AuthShell';
import { Button, ErrorBanner, Field, SuccessBanner } from '../../components/ui';
import { useAuth } from './AuthProvider';

/**
 * Foundation page for completing a Supabase password recovery.
 * Redirect URL should be configured in the Supabase Auth dashboard.
 */
export function ResetPasswordPage() {
  const { updatePassword, session } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);

    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    if (!session) {
      setError('Recovery session missing. Open the link from your email again.');
      return;
    }

    setSubmitting(true);
    try {
      await updatePassword(password);
      setDone(true);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update password.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell title="Set new password">
      <form onSubmit={onSubmit}>
        {error ? (
          <div className="mb-4">
            <ErrorBanner message={error} />
          </div>
        ) : null}
        {done ? (
          <div className="mb-4">
            <SuccessBanner message="Password updated." />
          </div>
        ) : null}

        <Field
          label="New password"
          name="password"
          required
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <Field
          label="Confirm password"
          name="confirm"
          required
          type="password"
          autoComplete="new-password"
          value={confirm}
          onChange={(event) => setConfirm(event.target.value)}
        />

        <Button type="submit" disabled={submitting} className="w-full min-h-11">
          {submitting ? 'Saving…' : 'Update password'}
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
