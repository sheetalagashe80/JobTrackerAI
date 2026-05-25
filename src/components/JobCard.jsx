import { useState } from 'react';

const STATUS_COLORS = {
  applied: '#3b82f6',
  followup: '#f59e0b',
  interview: '#a855f7',
  offer: '#22c55e',
  rejected: '#ef4444',
};

export default function JobCard({ job, onEdit, provided }) {
  const [expanded, setExpanded] = useState(false);

  const accentColor = STATUS_COLORS[job.status] || '#3b82f6';

  const formatDate = (dateStr) => {
    if (!dateStr) return '—';
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div
      className="job-card"
      style={{ '--accent': accentColor }}
      ref={provided?.innerRef}
      {...(provided?.draggableProps || {})}
      {...(provided?.dragHandleProps || {})}
    >
      <div className="job-card-header">
        <div className="job-card-title-wrap">
          <h3 className="job-card-title">{job.title}</h3>
          <span className="job-card-company">{job.company}</span>
        </div>
        <button className="job-card-edit-btn" onClick={() => onEdit(job)} title="Edit job">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
          </svg>
        </button>
      </div>

      <div className="job-card-accent-bar" />

      <div className="job-card-meta">
        {job.dateApplied && (
          <span className="job-meta-chip">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            {formatDate(job.dateApplied)}
          </span>
        )}
        {job.resume && (
          <span className="job-meta-chip">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            {job.resume}
          </span>
        )}
      </div>

      {job.description && (
        <div className="job-card-description">
          <p className={expanded ? 'desc-expanded' : 'desc-collapsed'}>
            {job.description}
          </p>
          {job.description.length > 100 && (
            <button className="desc-toggle" onClick={() => setExpanded(!expanded)}>
              {expanded ? 'Show less ▲' : 'Show more ▼'}
            </button>
          )}
        </div>
      )}

      {job.linkedinUrl && (
        <a
          className="job-card-link"
          href={job.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
          </svg>
          View on LinkedIn
        </a>
      )}
    </div>
  );
}
