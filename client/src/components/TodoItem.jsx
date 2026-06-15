import React, { useState } from 'react';

const TodoItem = ({ todo, onToggle, onDelete, onEdit, isDeleting, isToggling }) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleDeleteClick = () => {
    if (showDeleteConfirm) {
      onDelete(todo.id);
      setShowDeleteConfirm(false);
    } else {
      setShowDeleteConfirm(true);
      setTimeout(() => setShowDeleteConfirm(false), 3000);
    }
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setShowDeleteConfirm(false); }}
      className={`
        relative rounded-2xl border transition-all duration-300 overflow-hidden
        bg-[rgba(20,20,40,0.75)] backdrop-blur-md
        ${isHovered
          ? 'border-purple-500/30 shadow-[0_8px_32px_rgba(124,58,237,0.18)] -translate-y-0.5'
          : 'border-white/[0.06] shadow-none translate-y-0'
        }
        ${todo.done ? 'opacity-65' : 'opacity-100'}
      `}
    >
      {/* Left accent stripe */}
      <div className={`absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl transition-all duration-300 ${
        todo.done
          ? 'bg-gradient-to-b from-emerald-500 to-teal-500'
          : 'bg-gradient-to-b from-purple-500 to-pink-500'
      }`} />

      <div className="pl-5 pr-5 pt-4 pb-4">
        <div className="flex items-start gap-4">

          {/* ── Checkbox ── */}
          <button
            id={`toggle-btn-${todo.id}`}
            onClick={() => onToggle(todo)}
            disabled={isToggling}
            aria-label={todo.done ? 'Mark as active' : 'Mark as done'}
            className={`
              mt-0.5 flex-shrink-0 w-[22px] h-[22px] rounded-lg border-2 flex items-center justify-center
              transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500
              ${todo.done
                ? 'bg-gradient-to-br from-emerald-400 to-teal-500 border-transparent shadow-[0_0_14px_rgba(16,185,129,0.35)]'
                : 'border-slate-600 hover:border-purple-400 hover:shadow-[0_0_12px_rgba(124,58,237,0.25)]'
              }
              ${isToggling ? 'scale-90 opacity-70' : 'scale-100'}
            `}
          >
            {todo.done && (
              <svg width="12" height="12" fill="none" stroke="white" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.5} d="M5 13l4 4L19 7" />
              </svg>
            )}
          </button>

          {/* ── Content ── */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3">

              {/* Title + description */}
              <div className="flex-1 min-w-0">
                <h3 className={`font-semibold text-[0.95rem] leading-snug tracking-[-0.01em] transition-all duration-300 ${
                  todo.done ? 'line-through text-slate-500' : 'text-slate-100'
                }`}>
                  {todo.title}
                </h3>
                {todo.description && (
                  <p className={`mt-1.5 text-sm leading-relaxed transition-all duration-300 ${
                    todo.done ? 'line-through text-slate-600' : 'text-slate-400'
                  }`}>
                    {todo.description}
                  </p>
                )}
              </div>

              {/* Status badge */}
              <span className={`
                flex-shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full
                text-[0.7rem] font-semibold tracking-wide border transition-all duration-300
                ${todo.done
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                  : 'bg-purple-500/10 text-purple-400 border-purple-500/20'
                }
              `}>
                <span className={`w-1.5 h-1.5 rounded-full ${todo.done ? 'bg-emerald-400' : 'bg-purple-400'}`} />
                {todo.done ? 'Done' : 'Active'}
              </span>
            </div>

            {/* ID tag */}
            <div className="mt-2.5">
              <span className="text-[0.7rem] font-mono text-slate-600 bg-white/[0.03] border border-white/[0.05] px-1.5 py-0.5 rounded-md">
                #{todo.id}
              </span>
            </div>
          </div>
        </div>

        {/* ── Action buttons (reveal on hover) ── */}
        <div className={`
          flex items-center gap-2 overflow-hidden transition-all duration-300
          ${isHovered ? 'max-h-16 opacity-100 mt-3.5 pt-3 border-t border-white/[0.06]' : 'max-h-0 opacity-0 mt-0 pt-0 border-t-0'}
        `}>

          {/* Edit */}
          <button
            id={`edit-btn-${todo.id}`}
            onClick={() => onEdit(todo)}
            className="
              inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg
              text-xs font-medium text-cyan-400
              bg-cyan-400/10 hover:bg-cyan-400/18
              border border-cyan-400/20 hover:border-cyan-400/40
              transition-all duration-200
            "
          >
            <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Edit
          </button>

          {/* Toggle complete / reopen */}
          <button
            id={`complete-btn-${todo.id}`}
            onClick={() => onToggle(todo)}
            disabled={isToggling}
            className={`
              inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg
              text-xs font-medium border transition-all duration-200
              ${todo.done
                ? 'text-amber-400 bg-amber-400/10 hover:bg-amber-400/18 border-amber-400/20 hover:border-amber-400/40'
                : 'text-emerald-400 bg-emerald-400/10 hover:bg-emerald-400/18 border-emerald-400/20 hover:border-emerald-400/40'
              }
              disabled:opacity-50 disabled:cursor-not-allowed
            `}
          >
            {isToggling ? (
              <svg className="animate-spin" width="13" height="13" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
              </svg>
            ) : todo.done ? (
              <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            ) : (
              <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            )}
            {todo.done ? 'Reopen' : 'Complete'}
          </button>

          {/* Delete */}
          <button
            id={`delete-btn-${todo.id}`}
            onClick={handleDeleteClick}
            disabled={isDeleting}
            className={`
              ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg
              text-xs font-medium border transition-all duration-200
              disabled:opacity-50 disabled:cursor-not-allowed
              ${showDeleteConfirm
                ? 'text-white bg-red-500 hover:bg-red-600 border-red-400 animate-pulse'
                : 'text-red-400 bg-red-400/10 hover:bg-red-400/18 border-red-400/20 hover:border-red-400/40'
              }
            `}
          >
            {isDeleting ? (
              <svg className="animate-spin" width="13" height="13" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
              </svg>
            ) : (
              <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            )}
            {showDeleteConfirm ? 'Confirm?' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TodoItem;
