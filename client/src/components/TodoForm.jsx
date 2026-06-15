import React, { useState } from 'react';
import './TodoForm.css';

const TodoForm = ({ onAdd, loading }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [focused, setFocused] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await onAdd({ title: title.trim(), description: description.trim(), done: false });
    setTitle('');
    setDescription('');
    setIsExpanded(false);
  };

  return (
    <div className="todo-form-card animate-slide-down">
      {/* Header */}
      <div className="todo-form-header">
        <div className="todo-form-icon animate-pulse-glow">
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
        </div>
        <h2 className="todo-form-title">Create New Task</h2>
      </div>

      <form onSubmit={handleSubmit} className="todo-form-body">
        {/* Title */}
        <div className="todo-field-wrap">
          <label className="todo-field-label" htmlFor="todo-title">Task title</label>
          <input
            id="todo-title"
            type="text"
            value={title}
            onChange={(e) => { setTitle(e.target.value); if (e.target.value) setIsExpanded(true); }}
            onFocus={() => { setFocused('title'); setIsExpanded(true); }}
            onBlur={() => setFocused(null)}
            placeholder="What needs to be done?"
            className={`todo-input ${focused === 'title' ? 'todo-input-focused-purple' : ''}`}
            autoComplete="off"
          />
        </div>

        {/* Description — expands on focus */}
        <div className={`todo-desc-wrap ${isExpanded ? 'todo-desc-open' : 'todo-desc-closed'}`}>
          <div className="todo-field-wrap" style={{ paddingTop: '0.125rem' }}>
            <label className="todo-field-label" htmlFor="todo-description">Description <span className="todo-optional">(optional)</span></label>
            <textarea
              id="todo-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              onFocus={() => setFocused('desc')}
              onBlur={() => setFocused(null)}
              placeholder="Add more detail…"
              rows={3}
              className={`todo-input todo-textarea ${focused === 'desc' ? 'todo-input-focused-cyan' : ''}`}
            />
          </div>
        </div>

        {/* Submit */}
        <button
          id="add-todo-btn"
          type="submit"
          disabled={!title.trim() || loading}
          className="todo-submit-btn"
        >
          <span className="todo-submit-inner">
            {loading ? (
              <>
                <svg className="animate-spin" width="18" height="18" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                Adding…
              </>
            ) : (
              <>
                <svg width="17" height="17" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                </svg>
                Add Task
              </>
            )}
          </span>
          <div className="todo-submit-hover" />
        </button>
      </form>
    </div>
  );
};

export default TodoForm;
