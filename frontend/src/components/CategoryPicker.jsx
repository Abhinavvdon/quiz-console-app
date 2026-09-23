import React, { useState, useEffect } from 'react';
import { BookOpen, Layers, Code, Globe, Database, Cloud, ChevronRight, CheckCircle2 } from 'lucide-react';
import { fetchCategories, fetchStats } from '../services/api';

export default function CategoryPicker({ onStartQuiz }) {
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState('Data Structures');
  const [questionCount, setQuestionCount] = useState(5);
  const [timedMode, setTimedMode] = useState(false);
  const [stats, setStats] = useState({});

  useEffect(() => {
    fetchCategories().then(cats => {
      if (cats && cats.length > 0) {
        setCategories(cats);
        setSelectedCat(cats[0]);
      }
    });
    fetchStats().then(s => {
      if (s && s.questionsByCategory) {
        setStats(s.questionsByCategory);
      }
    });
  }, []);

  const getCategoryIcon = (name) => {
    switch (name) {
      case 'Data Structures':
        return Layers;
      case 'Java Core':
        return Code;
      case 'Web Development':
        return Globe;
      case 'Databases & SQL':
        return Database;
      case 'DevOps & Cloud':
        return Cloud;
      default:
        return BookOpen;
    }
  };

  const handleLaunch = () => {
    onStartQuiz({
      count: questionCount,
      category: selectedCat,
      timed: timedMode,
      title: `${selectedCat} Quiz`
    });
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 space-y-8">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white tracking-tight">Select a Quiz Category</h2>
        <p className="text-sm text-slate-400">
          Target specific technical domains or challenge yourself with the full question bank.
        </p>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {categories.map((cat) => {
          const Icon = getCategoryIcon(cat);
          const isSelected = selectedCat === cat;
          const count = stats[cat] || '5+';

          return (
            <div
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`cursor-pointer rounded-2xl p-5 border transition-all duration-200 select-none flex flex-col justify-between ${
                isSelected
                  ? 'bg-indigo-950/40 border-indigo-500 shadow-xl shadow-indigo-500/10 ring-1 ring-indigo-500'
                  : 'glass-panel hover:border-slate-700 hover:bg-slate-900/60'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-300'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                {isSelected && <CheckCircle2 className="w-5 h-5 text-indigo-400" />}
              </div>

              <div className="mt-4">
                <h4 className="text-base font-bold text-white">{cat}</h4>
                <p className="text-xs text-slate-400 mt-1">{count} Questions Available</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quiz Options Panel */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-6 max-w-2xl mx-auto">
        <h3 className="text-base font-semibold text-white">Quiz Configuration</h3>

        {/* Question Count Selector */}
        <div>
          <label className="text-xs font-medium text-slate-300 block mb-2">Number of Questions</label>
          <div className="flex gap-3">
            {[3, 5, 10].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setQuestionCount(num)}
                className={`flex-1 py-2 rounded-xl text-sm font-semibold border transition-all ${
                  questionCount === num
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-md shadow-indigo-600/30'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {num} Questions
              </button>
            ))}
          </div>
        </div>

        {/* Timer Mode Toggle */}
        <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div>
            <span className="text-sm font-medium text-white block">Speedrun Clock (15s per question)</span>
            <span className="text-xs text-slate-400">Adds an animated countdown timer bar to test rapid recall</span>
          </div>
          <button
            type="button"
            onClick={() => setTimedMode(!timedMode)}
            className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 ${
              timedMode ? 'bg-indigo-600 justify-end' : 'bg-slate-800 justify-start'
            }`}
          >
            <div className="w-4 h-4 rounded-full bg-white shadow-md"></div>
          </button>
        </div>

        {/* Start Button */}
        <button
          onClick={handleLaunch}
          className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 transition-all hover:scale-[1.01]"
        >
          <span>Start {selectedCat} Quiz</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
