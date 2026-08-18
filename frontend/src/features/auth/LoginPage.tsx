import { useState, type FormEvent } from 'react';
import { Link, Navigate } from 'react-router-dom';

import { useAuth } from './AuthProvider';
import { staffLandingPath } from './nav';
import { AuthShell } from '../../components/layout/AuthShell';
import { Button, ErrorBanner, Field } from '../../components/ui';
import { useDocumentMeta } from '../../components/seo/useDocumentMeta';
import { APP_NAME } from '../../config/branding';

export function LoginPage() {
  const { signIn, session, profile, loading } = useAuth();
  useDocumentMeta(`Staff Login | ${APP_NAME}`, `Staff and POS login for ${APP_NAME}.`);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  if (!loading && session && profile) {
    return <Navigate to={staffLandingPath(profile.role)} replace />;
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setFormError(null);
    setSubmitting(true);
    try {
      await signIn(identifier.trim(), password);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to sign in. Check your credentials.';
      setFormError(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell title="Staff Login">
      <form onSubmit={onSubmit}>
        {formError ? (
          <div className="mb-4">
            <ErrorBanner message={formError} />
          </div>
        ) : null}

        <Field
          label="Email/User ID"
          name="identifier"
          required
          type="text"
          autoComplete="username"
          value={identifier}
          onChange={(event) => setIdentifier(event.target.value)}
          placeholder="Enter email or user ID"
        />

        <Field
          label="Password"
          name="password"
          required
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter password"
        />

        <div className="mb-6 text-right">
          <Link to="/forgot-password" className="ui-link text-sm">
            Forgot password?
          </Link>
        </div>

        <Button type="submit" disabled={submitting} className="w-full min-h-11">
          {submitting ? 'Signing in…' : 'Sign In'}
        </Button>
      </form>
    </AuthShell>
  );
}
