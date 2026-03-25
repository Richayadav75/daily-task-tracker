import React, { useState } from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { format } from 'date-fns';
import { Pencil, Trash2, Calendar, Tag, AlignLeft, Star } from 'lucide-react';
import { Task, Priority } from '../types';
import TaskModal from './TaskModal';

interface Props {
  task: Task;
  index: number;
  onUpdate: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

const priorityColors: Record<Priority, string> = {
  low: '#61bd4f',
  medium: '#f2d600',
  high: '#eb5a46',
};

const priorityLabels: Record<Priority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};

export default function TaskCard({ task, index, onUpdate, onDelete }: Props) {
  const [editing, setEditing] = useState(false);

  return (
    <>
      <Draggable draggableId={task.id} index={index}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            className={`task-card ${snapshot.isDragging ? 'dragging' : ''}`}
          >
            {/* Priority bar */}
            <div
              className="priority-bar"
              style={{ backgroundColor: priorityColors[task.priority] }}
              title={`Priority: ${priorityLabels[task.priority]}`}
            />

            <div className="task-card-body">
              {task.isDaily && (
                <span className="badge badge-daily">
                  <Star size={10} /> Daily
                </span>
              )}

              {task.tags.length > 0 && (
                <div className="tag-row">
                  {task.tags.map((tag) => (
                    <span key={tag} className="tag-chip">{tag}</span>
                  ))}
                </div>
              )}

              <p className="task-title">{task.title}</p>

              {task.description && (
                <p className="task-desc">
                  <AlignLeft size={11} /> {task.description}
                </p>
              )}

              <div className="task-meta">
                <span className="meta-item">
                  <Calendar size={11} />
                  {format(new Date(task.createdAt), 'MMM d, yyyy')}
                </span>
                {task.dueDate && (
                  <span className="meta-item due">
                    <Tag size={11} />
                    Due: {format(new Date(task.dueDate), 'MMM d')}
                  </span>
                )}
              </div>
            </div>

            <div className="task-actions">
              <button className="icon-btn edit" onClick={() => setEditing(true)} title="Edit">
                <Pencil size={13} />
              </button>
              <button className="icon-btn delete" onClick={() => onDelete(task.id)} title="Delete">
                <Trash2 size={13} />
              </button>
            </div>
          </div>
        )}
      </Draggable>

      {editing && (
        <TaskModal
          task={task}
          onSave={(updated) => { onUpdate(updated); setEditing(false); }}
          onClose={() => setEditing(false)}
        />
      )}
    </>
  );
}
