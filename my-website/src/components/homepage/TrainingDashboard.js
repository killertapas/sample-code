import React, { useState } from 'react';

const TrainingCard = ({ t }) => (
  <div className={`p-4 rounded-lg shadow-sm bg-white dark:bg-slate-800 ${t.status==='completed' ? 'opacity-70' : ''}`}>
    <div className="flex justify-between items-start">
      <div>
        <h4 className="font-semibold">{t.title}</h4>
        <div className="text-xs text-slate-500">{t.status === 'completed' ? 'Completed' : 'In progress'}</div>
      </div>
      <div className="text-sm">{t.progress}%</div>
    </div>
    <div className="mt-3">
      <div className="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
        <div className="h-2 bg-emerald-400" style={{width: `${t.progress}%`}} />
      </div>
      <div className="mt-3 flex justify-end">
        <button className="px-3 py-1 text-sm rounded-md bg-indigo-600 text-white">Continue</button>
      </div>
    </div>
  </div>
);

const TrainingDashboard = ({ data }) => {
  const [filter, setFilter] = useState('active');

  if (!data) {
    return (
      <div className="p-6 rounded-xl bg-white dark:bg-slate-800 shadow-sm">Loading trainings…</div>
    );
  }

  const filtered = data.trainings.filter(t => filter === 'all' ? true : (filter === 'active' ? t.status !== 'completed' : t.status === 'completed'));

  return (
    <div className="p-6 rounded-xl shadow bg-white dark:bg-slate-800">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">My Training</h3>
          <div className="text-sm text-slate-500">Total: {data.summary.total} • Completed: {data.summary.completed} • {data.summary.skillLevel}</div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setFilter('active')} className={`px-3 py-1 rounded ${filter==='active' ? 'bg-slate-100 dark:bg-slate-700' : ''}`}>Active</button>
          <button onClick={() => setFilter('completed')} className={`px-3 py-1 rounded ${filter==='completed' ? 'bg-slate-100 dark:bg-slate-700' : ''}`}>Completed</button>
          <button onClick={() => setFilter('all')} className={`px-3 py-1 rounded ${filter==='all' ? 'bg-slate-100 dark:bg-slate-700' : ''}`}>All</button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.length === 0 ? (
          <div className="col-span-full text-slate-500">No trainings found.</div>
        ) : (
          filtered.map(t => <TrainingCard key={t.id} t={t} />)
        )}
      </div>
    </div>
  );
};

export default TrainingDashboard;
