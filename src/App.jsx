import { useState, useEffect, useCallback } from 'react';
import KanbanBoard from './components/KanbanBoard';
import JobModal from './components/JobModal';
import QuoteBanner from './components/QuoteBanner';
import { getAllJobs, addJob, updateJob, deleteJob } from './hooks/useJobDB';
import './App.css';

export default function App() {
  const [jobs, setJobs] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState(null);

  // Load all jobs from IndexedDB on mount
  useEffect(() => {
    getAllJobs()
      .then((data) => setJobs(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleOpenAdd = () => {
    setEditingJob(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (job) => {
    setEditingJob(job);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingJob(null);
  };

  const handleSave = async (formData) => {
    try {
      if (formData.id) {
        const updated = await updateJob(formData);
        setJobs((prev) => prev.map((j) => (j.id === updated.id ? updated : j)));
        showToast('Job updated successfully!');
      } else {
        const newJob = await addJob(formData);
        setJobs((prev) => [...prev, newJob]);
        showToast('Job added successfully!');
      }
      handleCloseModal();
    } catch (err) {
      console.error(err);
      showToast('Something went wrong. Please try again.', 'error');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteJob(id);
      setJobs((prev) => prev.filter((j) => j.id !== id));
      handleCloseModal();
      showToast('Job deleted.', 'info');
    } catch (err) {
      console.error(err);
      showToast('Could not delete job.', 'error');
    }
  };

  const handleDragEnd = useCallback(async (result) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const job = jobs.find((j) => j.id === draggableId);
    if (!job) return;

    const updatedJob = { ...job, status: destination.droppableId };
    setJobs((prev) => prev.map((j) => (j.id === draggableId ? updatedJob : j)));
    try {
      await updateJob(updatedJob);
    } catch (err) {
      console.error(err);
      setJobs((prev) => prev.map((j) => (j.id === draggableId ? job : j)));
      showToast('Failed to update job status.', 'error');
    }
  }, [jobs]);

  const filteredJobs = searchQuery.trim()
    ? jobs.filter(
        (j) =>
          j.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          j.company?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : jobs;

  const totalJobs = jobs.length;
  const offerCount = jobs.filter((j) => j.status === 'offer').length;
  const interviewCount = jobs.filter((j) => j.status === 'interview').length;

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-left">
          <div className="logo">
            <span className="logo-icon">🎯</span>
            <div>
              <h1 className="logo-title">JobTracker AI</h1>
              <p className="logo-sub">Your personal job search command center</p>
            </div>
          </div>
        </div>

        <div className="header-stats">
          <div className="stat-chip">
            <span className="stat-num">{totalJobs}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-chip stat-interview">
            <span className="stat-num">{interviewCount}</span>
            <span className="stat-label">Interviews</span>
          </div>
          <div className="stat-chip stat-offer">
            <span className="stat-num">{offerCount}</span>
            <span className="stat-label">Offers</span>
          </div>
        </div>

        <div className="header-right">
          <div className="search-wrap">
            <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              className="search-input"
              type="text"
              placeholder="Search jobs or companies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="btn-add" onClick={handleOpenAdd} id="add-job-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Add Job
          </button>
        </div>
      </header>

      {/* Quote Banner */}
      <QuoteBanner />

      {/* Main Board */}
      <main className="app-main">
        {loading ? (
          <div className="loading-state">
            <div className="spinner" />
            <p>Loading your jobs...</p>
          </div>
        ) : (
          <KanbanBoard
            jobs={filteredJobs}
            onEdit={handleOpenEdit}
            onDragEnd={handleDragEnd}
          />
        )}
      </main>

      {/* Modal */}
      {modalOpen && (
        <JobModal
          job={editingJob}
          onSave={handleSave}
          onDelete={handleDelete}
          onClose={handleCloseModal}
        />
      )}

      {/* Toast */}
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          {toast.type === 'success' && '✓ '}
          {toast.type === 'error' && '✕ '}
          {toast.type === 'info' && 'ℹ '}
          {toast.message}
        </div>
      )}
    </div>
  );
}
