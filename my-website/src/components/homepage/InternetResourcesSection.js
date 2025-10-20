import React, { useState } from 'react';

const ResourceCard = ({ r }) => (
  <div className="p-4 rounded-lg shadow-sm bg-white dark:bg-slate-800">
    <img src={r.thumbnail} alt="thumb" className="w-full h-36 object-cover rounded-md" />
    <h4 className="mt-3 font-semibold">{r.title}</h4>
    <div className="text-sm text-slate-500">{r.source}</div>
    <p className="text-sm mt-2 text-slate-600 dark:text-slate-300">{r.summary}</p>
    <div className="mt-3 flex justify-between items-center">
      <a href={r.url} target="_blank" rel="noreferrer" className="px-3 py-1 rounded bg-indigo-600 text-white text-sm">Open Resource</a>
      <div className="text-xs text-slate-500">Source: {r.source}</div>
    </div>
  </div>
);

const InternetResourcesSection = ({ data, onSearch }) => {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('all');

  const results = data ? data.results : [];

  return (
    <div className="p-6 rounded-xl shadow bg-white dark:bg-slate-800">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">Based on Internet</h3>
          <div className="text-sm text-slate-500">AI-curated learning from across the web</div>
        </div>
        <div className="flex gap-2 items-center">
          <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search topic" className="px-3 py-2 border rounded" />
          <select value={topic} onChange={(e)=>setTopic(e.target.value)} className="px-2 py-2 border rounded">
            <option value="all">All</option>
            <option value="frontend">Frontend</option>
            <option value="backend">Backend</option>
            <option value="data">Data</option>
          </select>
          <button onClick={() => onSearch(query)} className="px-3 py-2 rounded bg-indigo-600 text-white">Search</button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {results.length === 0 ? (
          <div className="col-span-full text-slate-500">No trending materials found. Try a new topic!</div>
        ) : (
          results.map(r => <ResourceCard key={r.id} r={r} />)
        )}
      </div>
    </div>
  );
};

export default InternetResourcesSection;
