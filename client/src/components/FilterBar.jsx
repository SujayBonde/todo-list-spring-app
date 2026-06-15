import React from 'react';

const FilterBar = ({ activeFilter, onFilterChange, onSearch, searchQuery }) => {
  const filters = [
    { id: 'all', label: 'All', icon: '⚡' },
    { id: 'active', label: 'Active', icon: '🔥' },
    { id: 'completed', label: 'Completed', icon: '✅' },
  ];

  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-6 animate-slide-up">
      {/* Search */}
      <div className="relative flex-1">
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none"
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          id="search-todos-input"
          type="text"
          value={searchQuery}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search tasks..."
          className="w-full bg-slate-900/60 text-slate-100 placeholder-slate-500 rounded-xl pl-11 pr-5 py-3 text-sm outline-none border border-slate-700/50 focus:border-purple-500 focus:shadow-[0_0_15px_rgba(124,58,237,0.2)] transition-all duration-300"
        />
        {searchQuery && (
          <button
            onClick={() => onSearch('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1.5 bg-slate-900/60 rounded-xl p-1.5 border border-slate-700/50">
        {filters.map((f) => (
          <button
            key={f.id}
            id={`filter-${f.id}-btn`}
            onClick={() => onFilterChange(f.id)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
              activeFilter === f.id
                ? 'text-white shadow-[0_0_15px_rgba(124,58,237,0.4)]'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            style={activeFilter === f.id ? { background: 'linear-gradient(135deg, #7c3aed, #ec4899)' } : {}}
          >
            <span className="text-xs">{f.icon}</span>
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterBar;
