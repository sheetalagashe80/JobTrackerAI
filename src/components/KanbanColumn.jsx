import { Droppable, Draggable } from '@hello-pangea/dnd';
import JobCard from './JobCard';

const COLUMN_META = {
  applied:   { label: 'Applied',      icon: '📨', color: '#3b82f6' },
  followup:  { label: 'Follow-Up',    icon: '🔔', color: '#f59e0b' },
  interview: { label: 'Interview',    icon: '💬', color: '#a855f7' },
  offer:     { label: 'Offer / Yes',  icon: '🎉', color: '#22c55e' },
  rejected:  { label: 'Rejected / No',icon: '🚫', color: '#ef4444' },
};

export default function KanbanColumn({ columnId, jobs, onEdit }) {
  const meta = COLUMN_META[columnId];

  return (
    <div className="kanban-column" style={{ '--col-color': meta.color }}>
      <div className="kanban-column-header">
        <span className="col-icon">{meta.icon}</span>
        <h2 className="col-title">{meta.label}</h2>
        <span className="col-count">{jobs.length}</span>
      </div>

      <Droppable droppableId={columnId}>
        {(provided, snapshot) => (
          <div
            className={`kanban-column-body ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {jobs.length === 0 && !snapshot.isDraggingOver && (
              <div className="col-empty">
                <span>No jobs here yet</span>
              </div>
            )}

            {jobs.map((job, index) => (
              <Draggable key={job.id} draggableId={job.id} index={index}>
                {(provided, snapshot) => (
                  <div
                    className={snapshot.isDragging ? 'card-dragging' : ''}
                    style={{ marginBottom: '12px' }}
                  >
                    <JobCard
                      job={job}
                      onEdit={onEdit}
                      provided={provided}
                    />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}
