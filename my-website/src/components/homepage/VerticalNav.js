import React from 'react';
import { Home, Compass, Book, Users, Settings, Code, BarChart2, Award } from 'lucide-react';

const VerticalNav = () => {
  const navItems = [
    { icon: Home, label: 'Infosys', isBrand: true },
    { icon: Compass, label: 'Explore' },
    { icon: Book, label: 'My Learning' },
    { icon: Code, label: 'Skills' },
    { icon: BarChart2, label: 'Progress' },
    { icon: Award, label: 'Certifications' },
    { icon: Users, label: 'Community' },
    { icon: Settings, label: 'Settings' }
  ];

  return (
    <div className="w-16 bg-slate-900 h-screen fixed left-0 top-0 flex flex-col items-center py-4 border-r border-slate-800">
      {navItems.map((item, index) => (
        <button
          key={item.label}
          className={`w-12 h-12 mb-2 flex items-center justify-center rounded-xl hover:bg-slate-800 group ${
            item.isBrand ? 'bg-blue-600 text-white' : 'text-slate-400'
          }`}
        >
          <item.icon size={20} />
          <span className="fixed left-16 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity">
            {item.label}
          </span>
        </button>
      ))}
    </div>
  );
};

export default VerticalNav;