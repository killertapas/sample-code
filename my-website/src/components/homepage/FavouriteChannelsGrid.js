import React from 'react';

const ChannelCard = ({ c, onToggle }) => (
  <div className="p-4 rounded-lg shadow-sm bg-white dark:bg-slate-800 flex gap-3 items-start">
    <img src={c.thumbnail} alt="thumb" className="w-16 h-16 rounded-md object-cover" />
    <div className="flex-1">
      <div className="flex justify-between items-start">
        <div>
          <h4 className="font-semibold">{c.name}</h4>
          <div className="text-xs text-slate-500">{c.topic}</div>
        </div>
        <div className="text-sm text-slate-500">#{c.id}</div>
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">{c.description}</p>
      <div className="mt-3 flex items-center gap-2">
        <button className="px-3 py-1 rounded bg-indigo-600 text-white text-sm">View Channel</button>
        <button onClick={() => onToggle(c.id)} className="px-2 py-1 text-sm rounded border">❤️</button>
      </div>
    </div>
  </div>
);

const FavouriteChannelsGrid = ({ data, onToggle }) => {
  if (!data) return <div className="p-6 rounded-xl bg-white dark:bg-slate-800">Loading...</div>;

  if (data.channels.length === 0) {
    return <div className="p-6 rounded-xl bg-white dark:bg-slate-800 text-slate-500">No favourite channels yet — explore and add your favourites!</div>;
  }

  return (
    <div className="p-6 rounded-xl shadow bg-white dark:bg-slate-800">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">My Favourite Channels</h3>
          <div className="text-sm text-slate-500">Total favourites: {data.total}</div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {data.channels.map(c => <ChannelCard onToggle={onToggle} key={c.id} c={c} />)}
      </div>
    </div>
  );
};

export default FavouriteChannelsGrid;
