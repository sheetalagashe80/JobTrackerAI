import { useState, useEffect } from 'react';

const EMPTY_JOB = {
  title: '',
  company: '',
  linkedinUrl: '',
  status: 'applied',
  description: '',
  dateApplied: '',
  resume: '',
};

const STATUS_OPTIONS = [
  { value: 'applied',   label: '📨 Applied' },
  { value: 'followup',  label: '🔔 Follow-Up' },
  { value: 'interview', label: '💬 Interview' },
  { value: 'offer',     label: '🎉 Offer / Yes' },
  { value: 'rejected',  label: '🚫 Rejected / No' },
];

export default function JobModal({ job, onSave, onDelete, onClose }) {
  const isEdit = Boolean(job?.id);
  const [form, setForm] = useState(EMPTY_JOB);
  const [errors, setErrors] = useState({});
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (job) {
      setForm({ ...EMPTY_JOB, ...job });
    } else {
      setForm({ ...EMPTY_JOB, dateApplied: new Date().toISOString().split('T')[0] });
    }
    setErrors({});
    setConfirmDelete(false);
  }, [job]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Job title is required';
    if (!form.company.trim()) errs.company = 'Company name is required';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onSave(form);
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-container">
        <div className="modal-header">
          <h2 className="modal-title">
            {isEdit ? '✏️ Edit Job' : '➕ Add New Job'}
          </h2>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <div className={`form-group ${errors.title ? 'has-error' : ''}`}>
              <label htmlFor="title">Job Title *</label>
              <input
                id="title"
                name="title"
                type="text"
                placeholder="e.g. Frontend Engineer"
                value={form.title}
                onChange={handleChange}
                autoFocus
              />
              {errors.title && <span className="field-error">{errors.title}</span>}
            </div>

            <div className={`form-group ${errors.company ? 'has-error' : ''}`}>
              <label htmlFor="company">Company Name *</label>
              <input
                id="company"
                name="company"
                type="text"
                placeholder="e.g. Google"
                value={form.company}
                onChange={handleChange}
              />
              {errors.company && <span className="field-error">{errors.company}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="status">Status</label>
              <select id="status" name="status" value={form.status} onChange={handleChange}>
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="dateApplied">Date Applied</label>
              <input
                id="dateApplied"
                name="dateApplied"
                type="date"
                value={form.dateApplied}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="linkedinUrl">LinkedIn / Job URL</label>
            <input
              id="linkedinUrl"
              name="linkedinUrl"
              type="url"
              placeholder="https://linkedin.com/jobs/view/..."
              value={form.linkedinUrl}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="resume">Resume Used</label>
            <input
              id="resume"
              name="resume"
              type="text"
              placeholder="e.g. Resume_v3_SWE.pdf"
              value={form.resume}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Job Description Preview</label>
            <textarea
              id="description"
              name="description"
              rows={4}
              placeholder="Paste a snippet of the job description..."
              value={form.description}
              onChange={handleChange}
            />
          </div>

          <div className="modal-actions">
            {isEdit && (
              <div className="delete-section">
                {!confirmDelete ? (
                  <button type="button" className="btn-danger-ghost" onClick={() => setConfirmDelete(true)}>
                    🗑 Delete
                  </button>
                ) : (
                  <div className="confirm-delete">
                    <span>Are you sure?</span>
                    <button type="button" className="btn-danger" onClick={() => onDelete(job.id)}>Yes, delete</button>
                    <button type="button" className="btn-ghost" onClick={() => setConfirmDelete(false)}>Cancel</button>
                  </div>
                )}
              </div>
            )}
            <div className="action-btns">
              <button type="button" className="btn-ghost" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn-primary">
                {isEdit ? 'Save Changes' : 'Add Job'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
