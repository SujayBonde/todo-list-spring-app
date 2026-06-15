import React, { useState, useEffect, useCallback } from 'react';
import { todoApi } from './api/todoApi';
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';
import EditModal from './components/EditModal';
import StatsBar from './components/StatsBar';
import FilterBar from './components/FilterBar';
import Toast from './components/Toast';
import './index.css';

let toastId = 0;

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addingTodo, setAddingTodo] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [savingEdit, setSavingEdit] = useState(false);
  const [deletingIds, setDeletingIds] = useState(new Set());
  const [togglingIds, setTogglingIds] = useState(new Set());
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [toasts, setToasts] = useState([]);
  const [error, setError] = useState(null);

  const showToast = useCallback((message, type = 'info') => {
    const id = ++toastId;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3500);
  }, []);

  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await todoApi.getAll();
      setTodos(res.data);
    } catch (err) {
      const msg = 'Failed to connect to server. Is Spring Boot running?';
      setError(msg);
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const handleAdd = async (todo) => {
    try {
      setAddingTodo(true);
      const res = await todoApi.create(todo);
      setTodos((prev) => [...prev, res.data]);
      showToast('Task created successfully! 🚀', 'success');
    } catch {
      showToast('Failed to create task.', 'error');
    } finally {
      setAddingTodo(false);
    }
  };

  const handleToggle = async (todo) => {
    try {
      setTogglingIds((prev) => new Set(prev).add(todo.id));
      const updated = { ...todo, done: !todo.done };
      const res = await todoApi.update(todo.id, updated);
      setTodos((prev) => prev.map((t) => (t.id === todo.id ? res.data : t)));
      showToast(updated.done ? '✅ Task marked as done!' : '🔄 Task reopened!', 'success');
    } catch {
      showToast('Failed to update task.', 'error');
    } finally {
      setTogglingIds((prev) => { const s = new Set(prev); s.delete(todo.id); return s; });
    }
  };

  const handleDelete = async (id) => {
    try {
      setDeletingIds((prev) => new Set(prev).add(id));
      await todoApi.delete(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
      showToast('Task deleted.', 'info');
    } catch {
      showToast('Failed to delete task.', 'error');
    } finally {
      setDeletingIds((prev) => { const s = new Set(prev); s.delete(id); return s; });
    }
  };

  const handleSaveEdit = async (todo) => {
    try {
      setSavingEdit(true);
      const res = await todoApi.update(todo.id, todo);
      setTodos((prev) => prev.map((t) => (t.id === todo.id ? res.data : t)));
      setEditingTodo(null);
      showToast('Task updated! ✏️', 'success');
    } catch {
      showToast('Failed to update task.', 'error');
    } finally {
      setSavingEdit(false);
    }
  };

  const filteredTodos = todos
    .filter((t) => {
      if (filter === 'active') return !t.done;
      if (filter === 'completed') return t.done;
      return true;
    })
    .filter((t) => {
      const q = searchQuery.toLowerCase();
      return (
        t.title?.toLowerCase().includes(q) ||
        t.description?.toLowerCase().includes(q)
      );
    });

  const completedCount = todos.filter((t) => t.done).length;
  const progress = todos.length > 0 ? Math.round((completedCount / todos.length) * 100) : 0;

  return (
    <div className="app-root">
      {/* Background orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />
      <div className="bg-grid" />

      {/* ── HEADER ── */}
      <header className="app-header">
        <div className="header-inner">
          {/* Logo */}
          <div className="header-logo">
            <div className="logo-icon animate-pulse-glow">
              <svg className="logo-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
            <div>
              <h1 className="logo-title gradient-text">TaskFlow</h1>
              <p className="logo-sub">Spring Boot · React</p>
            </div>
          </div>

          {/* Header centre — search on large screens */}
          <div className="header-search">
            <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search tasks…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="header-search-input"
            />
          </div>

          {/* Header right */}
          <div className="header-right">
            <div className="header-pill">
              <span className="header-pill-dot dot-green" />
              <span className="header-pill-label">
                {todos.length} task{todos.length !== 1 ? 's' : ''}
              </span>
            </div>
            <button
              id="refresh-btn"
              onClick={fetchTodos}
              disabled={loading}
              className="btn-refresh"
            >
              <svg className={`refresh-icon ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Refresh
            </button>
          </div>
        </div>
      </header>

      {/* ── LAYOUT ── */}
      <div className="app-layout">

        {/* ── SIDEBAR ── */}
        <aside className="app-sidebar">
          {/* Brand blurb */}
          <div className="sidebar-brand">
            <h2 className="sidebar-headline">
              <span className="gradient-text">Organize.</span><br />
              <span className="text-light">Focus.</span><br />
              <span className="gradient-text">Achieve.</span>
            </h2>
            <p className="sidebar-sub">Your intelligent task manager, powered by Spring Boot &amp; React.</p>
          </div>

          {/* Progress card */}
          {todos.length > 0 && (
            <div className="sidebar-card">
              <div className="sidebar-card-header">
                <span className="sidebar-card-label">Overall progress</span>
                <span className="sidebar-card-value gradient-text">{progress}%</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${progress}%` }} />
              </div>

              <div className="stat-grid">
                <div className="stat-block">
                  <span className="stat-number">{todos.length}</span>
                  <span className="stat-label">Total</span>
                </div>
                <div className="stat-block">
                  <span className="stat-number text-purple">{todos.filter(t => !t.done).length}</span>
                  <span className="stat-label">Active</span>
                </div>
                <div className="stat-block">
                  <span className="stat-number text-green">{completedCount}</span>
                  <span className="stat-label">Done</span>
                </div>
              </div>
            </div>
          )}

          {/* Filter buttons */}
          <div className="sidebar-card">
            <p className="sidebar-card-label" style={{ marginBottom: '0.75rem' }}>View</p>
            {['all', 'active', 'completed'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`filter-btn ${filter === f ? 'filter-btn-active' : ''}`}
              >
                <span className={`filter-dot ${f === 'all' ? 'dot-purple' : f === 'active' ? 'dot-amber' : 'dot-green'}`} />
                {f.charAt(0).toUpperCase() + f.slice(1)}
                <span className="filter-count">
                  {f === 'all' ? todos.length : f === 'active' ? todos.filter(t => !t.done).length : completedCount}
                </span>
              </button>
            ))}
          </div>

          {/* Connection info */}
          <p className="sidebar-footer">
            API · <code className="api-url">localhost:8080/api/todo</code>
          </p>
        </aside>

        {/* ── MAIN ── */}
        <main className="app-main">

          {/* Error banner */}
          {error && (
            <div className="error-card animate-slide-up">
              <div className="error-icon-wrap">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div className="error-body">
                <h3 className="error-title">Connection Error</h3>
                <p className="error-msg">{error}</p>
                <p className="error-hint">Make sure Spring Boot is running on <code>http://localhost:8080</code></p>
              </div>
              <button id="retry-btn" onClick={fetchTodos} className="btn-retry">Retry</button>
            </div>
          )}

          {/* Add task form */}
          <div className="section-label">New task</div>
          <TodoForm onAdd={handleAdd} loading={addingTodo} />

          {/* Mobile search */}
          <div className="mobile-search">
            <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search tasks…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="header-search-input"
            />
          </div>

          {/* Mobile stats */}
          {todos.length > 0 && (
            <div className="mobile-stats">
              <StatsBar todos={todos} />
            </div>
          )}

          {/* Mobile filter bar */}
          <div className="mobile-filter">
            <FilterBar
              activeFilter={filter}
              onFilterChange={setFilter}
              onSearch={setSearchQuery}
              searchQuery={searchQuery}
            />
          </div>

          {/* Task list header */}
          <div className="list-header">
            <span className="section-label" style={{ marginBottom: 0 }}>
              {filter === 'all' ? 'All tasks' : filter === 'active' ? 'Active tasks' : 'Completed tasks'}
            </span>
            {filteredTodos.length > 0 && (
              <span className="list-count">{filteredTodos.length} item{filteredTodos.length !== 1 ? 's' : ''}</span>
            )}
          </div>

          {/* Task list */}
          <div className="task-list">
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="skeleton-card">
                  <div className="skeleton-check shimmer" />
                  <div className="skeleton-body">
                    <div className="skeleton-line shimmer" style={{ width: `${60 + i * 8}%` }} />
                    <div className="skeleton-line shimmer" style={{ width: `${35 + i * 6}%`, height: '10px', marginTop: '8px' }} />
                  </div>
                  <div className="skeleton-badge shimmer" />
                </div>
              ))
            ) : filteredTodos.length === 0 ? (
              <div className="empty-state animate-fade-in">
                <div className="empty-icon animate-float">
                  {searchQuery ? (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="36" height="36">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  ) : (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="36" height="36">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  )}
                </div>
                <h3 className="empty-title">
                  {searchQuery ? 'No results found' : filter !== 'all' ? `No ${filter} tasks` : 'No tasks yet'}
                </h3>
                <p className="empty-sub">
                  {searchQuery
                    ? `No tasks match "${searchQuery}".`
                    : filter !== 'all'
                    ? `You have no ${filter} tasks right now.`
                    : 'Create your first task above to get started.'}
                </p>
              </div>
            ) : (
              filteredTodos.map((todo) => (
                <div key={todo.id} className="animate-slide-up">
                  <TodoItem
                    todo={todo}
                    onToggle={handleToggle}
                    onDelete={handleDelete}
                    onEdit={setEditingTodo}
                    isDeleting={deletingIds.has(todo.id)}
                    isToggling={togglingIds.has(todo.id)}
                  />
                </div>
              ))
            )}
          </div>
        </main>
      </div>

      {editingTodo && (
        <EditModal
          todo={editingTodo}
          onSave={handleSaveEdit}
          onClose={() => setEditingTodo(null)}
          loading={savingEdit}
        />
      )}

      <Toast toasts={toasts} />
    </div>
  );
}

export default App;
