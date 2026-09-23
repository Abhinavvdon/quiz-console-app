import React, { useState, useEffect } from 'react';
import { Trophy, Medal, Clock, Award, Filter, RefreshCw, UserCheck } from 'lucide-react';
import { fetchLeaderboard, fetchCategories } from '../services/api';

export default function Leaderboard() {
  const [entries, setEntries] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  const loadLeaderboard = async () => {
    setLoading(true);
    try {
      const [data, cats] = await Promise.all([
        fetchLeaderboard(selectedCategory),
        fetchCategories()
      ]);
      setEntries(data || []);
      setCategories(cats || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeaderboard();
  }, [selectedCategory]);

  const getRankBadge = (rank) => {
    if (rank === 0) {
      return (
        <div className="w-7 h-7 rounded-lg bg-amber-400/20 text-amber-300 border border-amber-400/40 flex items-center justify-center font-bold text-xs">
          🥇 1
        </div>
      );
    }
    if (rank === 1) {
      return (
        <div className="w-7 h-7 rounded-lg bg-slate-300/20 text-slate-200 border border-slate-300/40 flex items-center justify-center font-bold text-xs">
          🥈 2
        </div>
      );
    }
    if (rank === 2) {
      return (
        <div className="w-7 h-7 rounded-lg bg-amber-700/20 text-amber-500 border border-amber-600/40 flex items-center justify-center font-bold text-xs">
          🥉 3
        </div>
      );
    }
    return (
      <div className="w-7 h-7 rounded-lg bg-slate-800 text-slate-400 flex items-center justify-center font-mono text-xs font-bold">
        {rank + 1}
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-amber-400" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Global Leaderboard</h2>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Top scores achieved across categories, evaluated live with execution time tie-breakers.
          </p>
        </div>

        {/* Category filter */}
        <div className="flex items-center gap-2">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
          >
            <option value="All">All Categories</option>
            {categories.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <button
            onClick={loadLeaderboard}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
            title="Refresh Leaderboard"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="text-center py-16 text-slate-400">Loading Rankings...</div>
      ) : entries.length === 0 ? (
        <div className="glass-panel rounded-2xl p-12 text-center text-slate-400 border border-slate-800">
          No quiz attempts recorded in this category yet. Be the first to play!
        </div>
      ) : (
        <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-900/80 border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400 font-semibold">
                <tr>
                  <th className="py-3 px-4 w-16">Rank</th>
                  <th className="py-3 px-4">Player</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4 text-center">Score</th>
                  <th className="py-3 px-4 text-center">Accuracy</th>
                  <th className="py-3 px-4 text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-medium">
                {entries.map((entry, idx) => (
                  <tr key={entry.id || idx} className="hover:bg-slate-900/40 transition-colors">
                    
                    {/* Rank */}
                    <td className="py-3.5 px-4">
                      {getRankBadge(idx)}
                    </td>

                    {/* Player */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white text-xs font-bold uppercase shadow-sm">
                          {entry.playerName ? entry.playerName.charAt(0) : 'U'}
                        </div>
                        <span className="font-semibold text-white">
                          {entry.playerName || 'Anonymous Challenger'}
                        </span>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-3.5 px-4">
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                        {entry.category || 'General'}
                      </span>
                    </td>

                    {/* Score */}
                    <td className="py-3.5 px-4 text-center text-white font-bold">
                      {entry.score} / {entry.totalQuestions}
                    </td>

                    {/* Accuracy */}
                    <td className="py-3.5 px-4 text-center">
                      <span className={`font-bold ${
                        entry.percentage >= 80 ? 'text-emerald-400' : entry.percentage >= 60 ? 'text-amber-400' : 'text-slate-300'
                      }`}>
                        {entry.percentage}%
                      </span>
                    </td>

                    {/* Time */}
                    <td className="py-3.5 px-4 text-right text-slate-300 font-mono text-xs">
                      {entry.timeTakenSeconds}s
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
