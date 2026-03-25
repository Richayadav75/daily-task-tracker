import React, { useState } from 'react';
import { Droppable } from '@hello-pangea/dnd';
import { Plus } from 'lucide-react';
import { Column as ColumnType, Task } from '../types';
import TaskCard from './TaskCard';
import TaskModal from './TaskModal';

interface Props {
  column: ColumnType;
  tasks: Task[];
  onAddTask: (task: Task, columnId: string) => void;
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
}

export default function Column({ column, tasks, onAddTask, onUpdateTask, onDeleteTask }: Props) {
  const [adding, setAdding] = useState(false);

  return (
    <div className="column">
      <div className="column-header" style={{ borderTopColor: column.color }}>
        <div className="column-title-row">
          <span className="column-dot" style={{ backgroundColor: column.color }} />
          <h3 className="column-title">{column.title}</h3>
          <span className="column-count">{tasks.length}</span>
        </div>
        <button
          className="add-task-btn"
          onClick={() => setAdding(true)}
          title={`Add task to ${column.title}`}
        >
          <Plus size={14} />
        </button>
      </div>

      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`column-body ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
          >
            {tasks.map((task, index) => (
              <TaskCard
                key={task.id}
                task={task}
                index={index}
                onUpdate={onUpdateTask}
                onDelete={onDeleteTask}
              />
            ))}
            {provided.placeholder}

            {tasks.length === 0 && !snapshot.isDraggingOver && (
              <div className="empty-column">Drop tasks here</div>
            )}
          </div>
        )}
      </Droppable>

      {adding && (
        <TaskModal
          defaultIsDaily={column.id === 'col-daily'}
          onSave={(task) => { onAddTask(task, column.id); setAdding(false); }}
          onClose={() => setAdding(false)}
        />
      )}
    </div>
  );
}
