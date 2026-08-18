import { Badge } from '../../components/ui';
import { APP_NAME } from '../../config/branding';
import { useAuth } from './AuthProvider';
import { formatDate } from '../franchises/status';
import { roleLabel, roleTone } from '../users/labels';

export function ProfilePage() {
  const { profile } = useAuth();

  if (!profile) {
    return null;
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="ui-page-title">My Profile</h1>
      <p className="mt-1 text-sm text-text-muted">Your application profile from {APP_NAME}.</p>

      <div className="ui-card mt-5 p-6">
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-wide text-text-muted">Name</dt>
            <dd className="mt-1 font-medium">{profile.full_name}</dd>
          </div>
          {profile.role === 'EMPLOYEE' ? (
            <div>
              <dt className="text-xs uppercase tracking-wide text-text-muted">User ID</dt>
              <dd className="mt-1 font-medium">{profile.login_id ?? '—'}</dd>
            </div>
          ) : (
            <div>
              <dt className="text-xs uppercase tracking-wide text-text-muted">Email</dt>
              <dd className="mt-1 font-medium">{profile.email ?? '—'}</dd>
            </div>
          )}
          <div>
            <dt className="text-xs uppercase tracking-wide text-text-muted">Phone</dt>
            <dd className="mt-1 font-medium">{profile.phone ?? '—'}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-text-muted">Role</dt>
            <dd className="mt-1">
              <Badge tone={roleTone(profile.role)}>{roleLabel(profile.role)}</Badge>
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-text-muted">Franchise</dt>
            <dd className="mt-1 font-medium">
              {profile.role === 'SYSTEM_ADMIN'
                ? 'None'
                : (profile.franchise_name ?? profile.franchise_id ?? '—')}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-text-muted">Status</dt>
            <dd className="mt-1">
              <Badge tone={profile.is_active ? 'green' : 'muted'}>
                {profile.is_active ? 'Active' : 'Inactive'}
              </Badge>
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-text-muted">Created</dt>
            <dd className="mt-1 font-medium">{formatDate(profile.created_at)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
