import { DragDropContext } from '@hello-pangea/dnd';
import KanbanColumn from './KanbanColumn';

const COLUMNS = ['applied', 'followup', 'interview', 'offer', 'rejected'];

export default function KanbanBoard({ jobs, onEdit, onDragEnd }) {
  const jobsByColumn = COLUMNS.reduce((acc, col) => {
    acc[col] = jobs.filter((j) => j.status === col);
    return acc;
  }, {});

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="kanban-board">
        {COLUMNS.map((col) => (
          <KanbanColumn
            key={col}
            columnId={col}
            jobs={jobsByColumn[col]}
            onEdit={onEdit}
          />
        ))}
      </div>
    </DragDropContext>
  );
}
