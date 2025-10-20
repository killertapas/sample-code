import React from 'react';
import { Lightbulb, Clock } from 'lucide-react';

const ActivityCounters = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      <div className="bg-slate-800 rounded-lg p-4 flex items-center gap-4">
        <div className="p-3 bg-slate-700 rounded-full">
          <Lightbulb className="w-6 h-6 text-emerald-400" />
        </div>
        <div>
          <div className="text-sm text-slate-400">Activities</div>
          <div className="text-xl font-semibold">0 activities</div>
        </div>
      </div>

      <div className="bg-slate-800 rounded-lg p-4 flex items-center gap-4">
        <div className="p-3 bg-slate-700 rounded-full">
          <Clock className="w-6 h-6 text-emerald-400" />
        </div>
        <div>
          <div className="text-sm text-slate-400">Assigned Trainings</div>
          <div className="text-xl font-semibold">0 assigned trainings</div>
        </div>
      </div>
    </div>
  );
};

export default ActivityCounters;