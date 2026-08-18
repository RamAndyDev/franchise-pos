import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';

import { Badge, Button, ErrorBanner, LoadingBlock } from '../../components/ui';
import { getAudit } from '../../lib/auditsApi';
import { apiErrorMessage } from '../franchises/status';
import {
  auditStatusIcon,
  auditStatusLabel,
  auditStatusTone,
  formatAuditCreated,
  formatAuditDate,
} from '../../types/audit';

export function AuditDetailPage() {
  const { auditId } = useParams();

  const detailQuery = useQuery({
    queryKey: ['franchise-audit', auditId],
    queryFn: () => getAudit(auditId!),
    enabled: Boolean(auditId),
  });

  if (!auditId) {
    return <ErrorBanner message="Missing audit id." />;
  }
  if (detailQuery.isLoading) {
    return <LoadingBlock label="Loading audit…" />;
  }
  if (detailQuery.isError || !detailQuery.data) {
    return (
      <div className="mx-auto max-w-3xl">
        <ErrorBanner message={apiErrorMessage(detailQuery.error, 'Unable to load audit.')} />
        <Link to="/audit" className="mt-4 inline-block text-sm ui-link">
          ← Back to Audits
        </Link>
      </div>
    );
  }

  const audit = detailQuery.data;

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Link to="/audit" className="ui-link text-sm">
            ← Back to Audits
          </Link>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-text">Franchise Operational Audit</h1>
        </div>
        <Link to="/audit">
          <Button variant="muted">Back</Button>
        </Link>
      </div>

      <div className="ui-card mb-4 grid gap-3 p-5 text-sm sm:grid-cols-2">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[.06em] text-text-muted">Franchise</div>
          <div className="mt-1 font-semibold text-text">{audit.franchise_name}</div>
        </div>
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[.06em] text-text-muted">Audit Date</div>
          <div className="mt-1 font-semibold text-text">{formatAuditDate(audit.audit_date)}</div>
        </div>
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[.06em] text-text-muted">Auditor</div>
          <div className="mt-1 font-semibold text-text">{audit.auditor_name}</div>
        </div>
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[.06em] text-text-muted">Overall Result</div>
          <div className="mt-1">
            <Badge tone={auditStatusTone(audit.overall_status)}>{auditStatusLabel(audit.overall_status)}</Badge>
          </div>
        </div>
      </div>

      <div className="ui-card mb-4 p-5">
        <h2 className="ui-section-title mb-3">Checklist</h2>
        <div className="space-y-4">
          {audit.items.map((item) => (
            <div key={item.id} className="border-b border-border pb-4 last:border-b-0 last:pb-0">
              <div className="flex flex-wrap items-start gap-2">
                <span className="text-base font-semibold text-text" aria-hidden>
                  {auditStatusIcon(item.status)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-text">{item.checklist_item}</div>
                  <div className="mt-1">
                    <Badge tone={auditStatusTone(item.status)}>{auditStatusLabel(item.status)}</Badge>
                  </div>
                  {item.remarks ? <p className="mt-2 text-sm text-text-muted">{item.remarks}</p> : null}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="ui-card p-5">
        <h2 className="ui-section-title mb-2">General Remarks</h2>
        <p className="text-sm text-text-muted">{audit.remarks || '—'}</p>
        <div className="mt-4 text-xs text-text-muted">Created: {formatAuditCreated(audit.created_at)}</div>
      </div>
    </div>
  );
}
