import React, { useState } from 'react';

const EditModal = ({ todo, onSave, onClose, loading }) => {
  const [title, setTitle] = useState(todo.title || '');
  const [description, setDescription] = useState(todo.description || '');
  const [focused, setFocused] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({ ...todo, title: title.trim(), description: description.trim() });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="glass-card w-full max-w-md p-8 animate-slide-up relative"
        style={{ border: '1px solid rgba(124,58,237,0.4)', boxShadow: '0 0 60px rgba(124,58,237,0.2)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-slate-100">Edit Task</h2>
          </div>
          <button
            id="close-edit-modal-btn"
            onClick={onClose}
            className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors duration-200"
          >
            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Title</label>
            <input
              id="edit-title-input"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onFocus={() => setFocused('title')}
              onBlur={() => setFocused(null)}
              className={`w-full bg-slate-900/60 text-slate-100 placeholder-slate-500 rounded-xl px-5 py-3.5 text-base outline-none transition-all duration-300 border ${
                focused === 'title'
                  ? 'border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.3)]'
                  : 'border-slate-700/50'
              }`}
              placeholder="Task title..."
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Description</label>
            <textarea
              id="edit-description-input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              onFocus={() => setFocused('desc')}
              onBlur={() => setFocused(null)}
              rows={4}
              className={`w-full bg-slate-900/60 text-slate-100 placeholder-slate-500 rounded-xl px-5 py-3.5 text-sm outline-none resize-none transition-all duration-300 border ${
                focused === 'desc'
                  ? 'border-purple-500 shadow-[0_0_20px_rgba(124,58,237,0.3)]'
                  : 'border-slate-700/50'
              }`}
              placeholder="Add description..."
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              id="cancel-edit-btn"
              type="button"
              onClick={onClose}
              className="flex-1 py-3.5 rounded-xl font-semibold text-slate-400 bg-slate-800 hover:bg-slate-700 transition-all duration-200 border border-slate-700"
            >
              Cancel
            </button>
            <button
              id="save-edit-btn"
              type="submit"
              disabled={!title.trim() || loading}
              className="flex-1 py-3.5 rounded-xl font-semibold text-white transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed relative overflow-hidden group"
              style={{ background: 'linear-gradient(135deg, #06b6d4, #7c3aed)' }}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Saving...
                  </>
                ) : 'Save Changes'}
              </span>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditModal;
