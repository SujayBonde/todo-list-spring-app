import React from 'react';

const StatsBar = ({ todos }) => {
  const total = todos.length;
  const done = todos.filter((t) => t.done).length;
  const active = total - done;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  const stats = [
    {
      label: 'Total',
      value: total,
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
      color: 'from-purple-500 to-pink-500',
      bg: 'bg-purple-500/10',
      border: 'border-purple-500/20',
      text: 'text-purple-400',
    },
    {
      label: 'Active',
      value: active,
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'from-cyan-500 to-blue-500',
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/20',
      text: 'text-cyan-400',
    },
    {
      label: 'Completed',
      value: done,
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'from-emerald-500 to-teal-500',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
      text: 'text-emerald-400',
    },
  ];

  return (
    <div className="glass-card p-5 mb-6 animate-slide-up">
      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-4 mb-5">
        {stats.map((s) => (
          <div
            key={s.label}
            className={`${s.bg} border ${s.border} rounded-xl p-4 text-center transition-all duration-300 hover:scale-105`}
          >
            <div className={`flex items-center justify-center gap-1.5 ${s.text} mb-2`}>
              {s.icon}
              <span className="text-xs font-semibold uppercase tracking-wider">{s.label}</span>
            </div>
            <p className={`text-3xl font-bold bg-gradient-to-r ${s.color} bg-clip-text text-transparent`}>
              {s.value}
            </p>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      {total > 0 && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-400">Progress</span>
            <span className="text-xs font-bold text-slate-300">{percent}%</span>
          </div>
          <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700 ease-out"
              style={{
                width: `${percent}%`,
                background: 'linear-gradient(90deg, #7c3aed, #ec4899, #06b6d4)',
              }}
            />
          </div>
          {percent === 100 && (
            <p className="mt-2 text-center text-xs font-semibold text-emerald-400 animate-pulse">
              🎉 All tasks completed!
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default StatsBar;
