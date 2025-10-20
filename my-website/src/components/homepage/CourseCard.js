import React from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

const CourseCard = ({ course }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-800 rounded-lg overflow-hidden"
    >
      <div className="aspect-video relative">
        <img 
          src={course.thumbnail} 
          alt={course.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        {course.progress && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-700">
            <div 
              className="h-full bg-emerald-400"
              style={{ width: `${course.progress}%` }}
            />
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-slate-400">{course.level}</span>
          <div className="flex items-center text-sm text-slate-400">
            <Clock className="w-4 h-4 mr-1" />
            {course.duration}
          </div>
        </div>
        
        <h3 className="font-semibold mb-2">{course.title}</h3>
        
        {course.progress && (
          <div className="text-sm text-slate-400">
            Progress: {course.progress}%
          </div>
        )}
        
        {course.lastWatched && (
          <div className="text-xs text-slate-500 mt-2">
            Last watched: {course.lastWatched}
          </div>
        )}
        
        <button className="mt-3 w-full py-2 bg-emerald-500 text-slate-900 rounded font-medium hover:bg-emerald-400 transition-colors">
          {course.progress ? 'Continue' : 'Start Learning'}
        </button>
      </div>
    </motion.div>
  );
};

export default CourseCard;