import React from 'react';
import { Search, Bell } from 'lucide-react';

const TopBar = () => {
  return (
    <div className="w-full bg-transparent p-4 flex items-center gap-4">
      <div className="flex-1">
        <div className="bg-slate-800 rounded-md flex items-center overflow-hidden">
          <input className="flex-1 px-4 py-2 bg-transparent text-slate-200 placeholder-slate-400" placeholder="What do you want to learn?" />
          <button className="px-4 bg-emerald-400 text-slate-900"><Search size={16} /></button>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="p-2 rounded hover:bg-slate-800"><Bell size={18} /></button>
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-400 to-yellow-400 flex items-center justify-center text-white">T</div>
      </div>
    </div>
  );
};

export default TopBar;
