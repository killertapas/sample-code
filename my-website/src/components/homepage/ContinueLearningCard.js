import React from 'react';
import { motion } from 'framer-motion';

const ContinueLearningCard = ({ data, onContinue }) => {
  if (!data) {
    return (
      <div className="p-6 rounded-xl shadow-sm bg-white dark:bg-slate-800">
        <div className="animate-pulse">
          <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-3"></div>
          <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  const lastWatched = new Date(data.lastWatched).toLocaleString();

  return (
    <motion.div initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} className="p-6 rounded-xl shadow bg-white dark:bg-slate-800">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold">Continue Learning</h3>
          <p className="text-sm text-slate-500">{data.courseTitle}</p>
        </div>
        <div className="text-sm text-slate-500">{data.progress}%</div>
      </div>

      <div className="mt-4">
        <div className="w-full bg-slate-100 dark:bg-slate-700 h-3 rounded-full overflow-hidden">
          <div className="h-3 bg-gradient-to-r from-indigo-500 to-indigo-400 rounded-full" style={{width: `${data.progress}%`}} />
        </div>
        <div className="mt-2 text-xs text-slate-500">Last watched: {lastWatched}</div>
        <div className="mt-4 flex items-center gap-3">
          <button onClick={() => onContinue(data.nextLessonPath)} className="px-4 py-2 bg-indigo-600 text-white rounded-md">Continue Learning</button>
          <div className="text-sm text-slate-500">{data.message}</div>
        </div>
      </div>
    </motion.div>
  );
};

export default ContinueLearningCard;
