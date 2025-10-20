import React from 'react';
import { Home, Compass, BookOpen, Users, Settings } from 'lucide-react';

const Sidebar = () => {
  const items = [
    { icon: Home, label: 'Home' },
    { icon: Compass, label: 'Explore' },
    { icon: BookOpen, label: 'Courses' },
    { icon: Users, label: 'Community' },
    { icon: Settings, label: 'Settings' }
  ];

  return (
    <aside className="w-16 md:w-20 bg-slate-900 text-slate-200 h-screen sticky top-0 flex flex-col items-center py-6 gap-4">
      <div className="mb-2 text-xs font-semibold">Infosys</div>
      <nav className="flex flex-col items-center gap-4">
        {items.map((it) => {
          const Icon = it.icon;
          return (
            <div key={it.label} className="p-2 rounded hover:bg-slate-800 cursor-pointer">
              <Icon size={18} />
            </div>
          );
        })}
      </nav>
      <div className="mt-auto text-xs text-slate-500">v1.0</div>
    </aside>
  );
};

export default Sidebar;
