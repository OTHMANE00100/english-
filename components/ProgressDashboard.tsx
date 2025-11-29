import React from 'react';
import { UserProgress } from '../types';
import { LEVELS } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { X } from 'lucide-react';

interface ProgressDashboardProps {
  progress: UserProgress;
  onClose: () => void;
}

const ProgressDashboard: React.FC<ProgressDashboardProps> = ({ progress, onClose }) => {
  const data = LEVELS.map(level => {
    const stats = progress.levelProgress[level.id] || { correct: 0, total: 0 };
    return {
      name: `Lvl ${level.id}`,
      accuracy: stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0,
      total: stats.total
    };
  });

  const totalAccuracy = progress.totalExercises > 0 
    ? Math.round((progress.correctAnswers / progress.totalExercises) * 100) 
    : 0;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800">Your Progress</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto">
            {/* Summary Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-indigo-50 p-4 rounded-xl text-center">
                    <p className="text-sm text-indigo-600 font-semibold uppercase">Total Exercises</p>
                    <p className="text-3xl font-bold text-indigo-900">{progress.totalExercises}</p>
                </div>
                <div className="bg-green-50 p-4 rounded-xl text-center">
                    <p className="text-sm text-green-600 font-semibold uppercase">Correct</p>
                    <p className="text-3xl font-bold text-green-900">{progress.correctAnswers}</p>
                </div>
                <div className="bg-amber-50 p-4 rounded-xl text-center">
                    <p className="text-sm text-amber-600 font-semibold uppercase">Overall Accuracy</p>
                    <p className="text-3xl font-bold text-amber-900">{totalAccuracy}%</p>
                </div>
            </div>

            {/* Chart */}
            <div className="h-64 md:h-80 w-full mb-6">
                <h3 className="text-lg font-bold text-gray-700 mb-4">Performance by Level</h3>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} unit="%" />
                        <Tooltip 
                            cursor={{fill: '#f3f4f6'}}
                            contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                        />
                        <Bar dataKey="accuracy" radius={[4, 4, 0, 0]}>
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.accuracy >= 70 ? '#10b981' : entry.accuracy >= 40 ? '#f59e0b' : '#6366f1'} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
            
            <p className="text-center text-sm text-gray-500 italic">
                Keep practicing to improve your statistics across all 10 levels!
            </p>
        </div>
      </div>
    </div>
  );
};

export default ProgressDashboard;