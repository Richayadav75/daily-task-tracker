import React, { useState, useEffect } from 'react';
import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import { format } from 'date-fns';
import { LayoutDashboard, Plus, Sun } from 'lucide-react';
import { BoardState, Task } from './types';
import { loadBoard, saveBoard } from './utils/storage';
import Column from './components/Column';
import TaskModal from './components/TaskModal';
import './App.css';

export default function App() {
  const [board, setBoard] = useState<BoardState>(loadBoard);
  const [addingGlobal, setAddingGlobal] = useState(false);

  useEffect(() => {
    saveBoard(board);
  }, [board]);

  function onDragEnd(result: DropResult) {
    const { source, destination, draggableId } = result;
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    setBoard((prev) => {
      const next = { ...prev, columns: { ...prev.columns } };
      const srcCol = { ...next.columns[source.droppableId], taskIds: [...next.columns[source.droppableId].taskIds] };
      const dstCol = source.droppableId === destination.droppableId
        ? srcCol
        : { ...next.columns[destination.droppableId], taskIds: [...next.columns[destination.droppableId].taskIds] };

      srcCol.taskIds.splice(source.index, 1);
      dstCol.taskIds.splice(destination.index, 0, draggableId);

      next.columns[srcCol.id] = srcCol;
      next.columns[dstCol.id] = dstCol;
      return next;
    });
  }

  function addTask(task: Task, columnId: string) {
    setBoard((prev) => {
      const col = prev.columns[columnId];
      return {
        ...prev,
        tasks: { ...prev.tasks, [task.id]: task },
        columns: {
          ...prev.columns,
          [columnId]: { ...col, taskIds: [...col.taskIds, task.id] },
        },
      };
    });
  }

  function updateTask(task: Task) {
    setBoard((prev) => ({
      ...prev,
      tasks: { ...prev.tasks, [task.id]: task },
    }));
  }

  function deleteTask(taskId: string) {
    setBoard((prev) => {
      const tasks = { ...prev.tasks };
      delete tasks[taskId];
      const columns = Object.fromEntries(
        Object.entries(prev.columns).map(([id, col]) => [
          id,
          { ...col, taskIds: col.taskIds.filter((tid) => tid !== taskId) },
        ])
      );
      return { ...prev, tasks, columns };
    });
  }

  const totalTasks = Object.keys(board.tasks).length;
  const doneTasks = board.columns['col-done']?.taskIds.length ?? 0;
  const dailyTasks = board.columns['col-daily']?.taskIds.length ?? 0;

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-left">
          <LayoutDashboard size={22} className="header-icon" />
          <span className="header-title">TaskBoard</span>
          <span className="header-date">
            <Sun size={13} />
            {format(new Date(), 'EEEE, MMMM d, yyyy')}
          </span>
        </div>

        <div className="header-stats">
          <div className="stat-chip">
            <span className="stat-num">{totalTasks}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-chip daily">
            <span className="stat-num">{dailyTasks}</span>
            <span className="stat-label">Daily</span>
          </div>
          <div className="stat-chip done">
            <span className="stat-num">{doneTasks}</span>
            <span className="stat-label">Done</span>
          </div>
        </div>

        <button className="btn btn-primary header-add-btn" onClick={() => setAddingGlobal(true)}>
          <Plus size={15} /> Add Task
        </button>
      </header>

      {/* Board */}
      <main className="board-container">
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="board">
            {board.columnOrder.map((colId) => {
              const column = board.columns[colId];
              const tasks = column.taskIds.map((tid) => board.tasks[tid]).filter(Boolean);
              return (
                <Column
                  key={colId}
                  column={column}
                  tasks={tasks}
                  onAddTask={addTask}
                  onUpdateTask={updateTask}
                  onDeleteTask={deleteTask}
                />
              );
            })}
          </div>
        </DragDropContext>
      </main>

      {addingGlobal && (
        <TaskModal
          onSave={(task) => { addTask(task, 'col-todo'); setAddingGlobal(false); }}
          onClose={() => setAddingGlobal(false)}
        />
      )}
    </div>
  );
}
