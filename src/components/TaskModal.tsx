import React, { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { Task, Priority } from '../types';

interface Props {
  task?: Task;
  defaultColumnId?: string;
  defaultIsDaily?: boolean;
  onSave: (task: Task) => void;
  onClose: () => void;
}

function generateId() {
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export default function TaskModal({ task, defaultIsDaily = false, onSave, onClose }: Props) {
  const [title, setTitle] = useState(task?.title ?? '');
  const [description, setDescription] = useState(task?.description ?? '');
  const [priority, setPriority] = useState<Priority>(task?.priority ?? 'medium');
  const [dueDate, setDueDate] = useState(task?.dueDate ?? '');
  const [isDaily, setIsDaily] = useState(task?.isDaily ?? defaultIsDaily);
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>(task?.tags ?? []);
  const [error, setError] = useState('');

  function addTag() {
    const t = tagInput.trim();
    if (t && !tags.includes(t)) setTags([...tags, t]);
    setTagInput('');
  }

  function removeTag(tag: string) {
    setTags(tags.filter((t) => t !== tag));
  }

  function handleSave() {
    if (!title.trim()) { setError('Title is required'); return; }
    onSave({
      id: task?.id ?? generateId(),
      title: title.trim(),
      description: description.trim(),
      priority,
      createdAt: task?.createdAt ?? new Date().toISOString(),
      dueDate: dueDate || undefined,
      tags,
      isDaily,
    });
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{task ? 'Edit Task' : 'New Task'}</h2>
          <button className="icon-btn" onClick={onClose}><X size={18} /></button>
        </div>

        <div className="modal-body">
          {error && <p className="form-error">{error}</p>}

          <label className="form-label">Title *</label>
          <input
            className="form-input"
            value={title}
            onChange={(e) => { setTitle(e.target.value); setError(''); }}
            placeholder="Task title..."
            autoFocus
          />

          <label className="form-label">Description</label>
          <textarea
            className="form-input form-textarea"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optional description..."
            rows={3}
          />

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Priority</label>
              <select
                className="form-input form-select"
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Due Date</label>
              <input
                type="date"
                className="form-input"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
          </div>

          <label className="form-label">Tags</label>
          <div className="tag-input-row">
            <input
              className="form-input"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addTag(); } }}
              placeholder="Add a tag and press Enter..."
            />
            <button className="btn btn-secondary" onClick={addTag}>
              <Plus size={14} />
            </button>
          </div>
          {tags.length > 0 && (
            <div className="tag-row" style={{ marginTop: 6 }}>
              {tags.map((tag) => (
                <span key={tag} className="tag-chip removable" onClick={() => removeTag(tag)}>
                  {tag} <X size={9} />
                </span>
              ))}
            </div>
          )}

          <label className="form-label checkbox-label">
            <input
              type="checkbox"
              checked={isDaily}
              onChange={(e) => setIsDaily(e.target.checked)}
            />
            Mark as Daily Task
          </label>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave}>
            {task ? 'Save Changes' : 'Add Task'}
          </button>
        </div>
      </div>
    </div>
  );
}
