import React from 'react';
import { Bell, User } from 'lucide-react';

const HeaderSection = ({ name = 'Tapas', onToggleDark, dark }) => {
  return (
    <header className="sticky top-0 z-30 bg-white/70 backdrop-blur-md dark:bg-slate-900/70 border-b">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <nav className="flex items-center gap-6">
          <div className="text-xl font-semibold">LearnerHub</div>
          <ul className="hidden md:flex items-center gap-4 text-sm text-slate-700">
            <li className="hover:underline cursor-pointer">Home</li>
            <li className="hover:underline cursor-pointer">Courses</li>
            <li className="hover:underline cursor-pointer">Community</li>
            <li className="hover:underline cursor-pointer">Profile</li>
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <button className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-r from-indigo-500 to-indigo-400 text-white text-sm">New</button>
          <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
            <Bell size={18} />
          </button>

          <div className="flex items-center gap-3">
            <div className="text-sm text-slate-800 dark:text-slate-200 mr-2">
              <div>Welcome back, <span className="font-semibold">{name}</span> 👋</div>
              <div className="text-xs text-slate-500">You’re doing great! Let’s continue your learning journey today.</div>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-yellow-400 flex items-center justify-center text-white">
              <User size={16} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default HeaderSection;
