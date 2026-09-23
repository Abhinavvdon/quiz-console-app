import React, { useState, useEffect, useRef } from 'react';
import { Clock, Flame, ChevronRight, AlertCircle, X, Check, Award } from 'lucide-react';
import { playTickSound, playCorrectSound, playWrongSound } from '../utils/sound';

export default function QuizGame({ questions, config, onFinish, onQuit }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({}); // { [questionId]: selectedOption }
  const [startTime] = useState(Date.now());
  const [timeLeft, setTimeLeft] = useState(config.timed ? 15 : 0);
  const [totalSecondsElapsed, setTotalSecondsElapsed] = useState(0);
  const [streak, setStreak] = useState(0);
  const [showQuitModal, setShowQuitModal] = useState(false);

  const currentQ = questions[currentIndex] || {};
  const totalQuestions = questions.length;
  const currentSelection = selectedAnswers[currentQ.id];

  // Cumulative timer
  useEffect(() => {
    const interval = setInterval(() => {
      setTotalSecondsElapsed(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Per-question countdown for timed mode
  useEffect(() => {
    if (!config.timed) return;
    setTimeLeft(15);
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          handleTimeExpire();
          return 0;
        }
        if (prev <= 5) {
          playTickSound();
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentIndex, config.timed]);

  const handleTimeExpire = () => {
    // If time expires and no answer chosen, advance automatically
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  // Keyboard navigation (1, 2, 3, 4 and Enter)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (showQuitModal) return;
      if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = parseInt(e.key, 10) - 1;
        const options = [currentQ.opt1, currentQ.opt2, currentQ.opt3, currentQ.opt4];
        if (options[idx]) {
          handleSelectOption(options[idx]);
        }
      } else if (e.key === 'Enter') {
        if (currentSelection) {
          handleNextOrSubmit();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentQ, currentSelection, showQuitModal, currentIndex]);

  const handleSelectOption = (opt) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQ.id]: opt
    }));
  };

  const handleNextOrSubmit = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    const elapsed = Math.max(1, Math.round((Date.now() - startTime) / 1000));
    const formattedAnswers = questions.map(q => ({
      questionId: q.id,
      selectedOption: selectedAnswers[q.id] || ''
    }));

    onFinish({
      answers: formattedAnswers,
      timeTakenSeconds: elapsed,
      category: config.category || 'General'
    });
  };

  const progressPercentage = ((currentIndex + 1) / totalQuestions) * 100;
  const options = [
    { key: '1', text: currentQ.opt1 },
    { key: '2', text: currentQ.opt2 },
    { key: '3', text: currentQ.opt3 },
    { key: '4', text: currentQ.opt4 }
  ];

  return (
    <div className="max-w-3xl mx-auto py-6 px-4 space-y-6">
      
      {/* Top Bar: Category, Progress & Timer */}
      <div className="flex items-center justify-between gap-4">
        
        {/* Left: Category & Quit */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowQuitModal(true)}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-rose-400 hover:border-rose-500/30 transition-colors"
            title="Quit Quiz"
          >
            <X className="w-4 h-4" />
          </button>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
              {currentQ.category || config.title || 'Technical Quiz'}
            </span>
            <div className="text-sm font-bold text-white">
              Question {currentIndex + 1} of {totalQuestions}
            </div>
          </div>
        </div>

        {/* Right: Timer / Clock */}
        <div className="flex items-center gap-3">
          {config.timed ? (
            <div className={`flex items-center gap-1.5 px-3 py-1 rounded-xl font-mono text-sm font-bold border transition-colors ${
              timeLeft <= 5 
                ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse'
                : 'bg-slate-900 text-amber-300 border-amber-500/30'
            }`}>
              <Clock className="w-4 h-4 text-amber-400" />
              <span>{timeLeft}s</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs text-slate-300">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>{Math.floor(totalSecondsElapsed / 60)}:{String(totalSecondsElapsed % 60).padStart(2, '0')}</span>
            </div>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800/80">
        <div
          className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full transition-all duration-300 ease-out"
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>

      {/* Question Card */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-700/80 shadow-2xl relative overflow-hidden">
        
        {/* Difficulty Pill */}
        <div className="flex items-center justify-between mb-4">
          <span className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
            currentQ.difficulty === 'Hard'
              ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
              : currentQ.difficulty === 'Medium'
              ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
              : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
          }`}>
            {currentQ.difficulty || 'Standard'}
          </span>
          <span className="text-xs text-slate-400 font-medium hidden sm:inline">
            Hotkeys: <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-mono">1</kbd> - <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-mono">4</kbd>
          </span>
        </div>

        {/* Question Text */}
        <h3 className="text-xl sm:text-2xl font-bold text-white leading-relaxed tracking-tight mb-8">
          {currentQ.questionText}
        </h3>

        {/* Options Grid */}
        <div className="space-y-3">
          {options.map((opt) => {
            const isSelected = currentSelection === opt.text;
            return (
              <div
                key={opt.key}
                onClick={() => handleSelectOption(opt.text)}
                className={`group cursor-pointer p-4 rounded-2xl border transition-all duration-200 flex items-center justify-between select-none ${
                  isSelected
                    ? 'bg-indigo-600/20 border-indigo-500 shadow-lg shadow-indigo-600/15 ring-1 ring-indigo-500'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/40'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono text-xs font-bold transition-colors ${
                    isSelected
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-800 text-slate-400 group-hover:text-slate-200'
                  }`}>
                    {opt.key}
                  </div>
                  <span className={`text-sm sm:text-base font-medium transition-colors ${
                    isSelected ? 'text-white font-semibold' : 'text-slate-200 group-hover:text-white'
                  }`}>
                    {opt.text}
                  </span>
                </div>

                <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                  isSelected
                    ? 'border-indigo-400 bg-indigo-500 text-white'
                    : 'border-slate-700 group-hover:border-slate-600'
                }`}>
                  {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Bottom Action Footer */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={() => setShowQuitModal(true)}
          className="text-xs text-slate-400 hover:text-slate-200 font-medium px-3 py-2 transition-colors"
        >
          Abandon Quiz
        </button>

        <button
          onClick={handleNextOrSubmit}
          disabled={!currentSelection}
          className={`flex items-center gap-2 py-3 px-6 rounded-xl font-bold text-sm transition-all duration-200 ${
            currentSelection
              ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white shadow-xl shadow-indigo-600/25 hover:translate-y-[-1px]'
              : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/50'
          }`}
        >
          <span>{currentIndex < totalQuestions - 1 ? 'Next Question' : 'Submit Quiz'}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Quit Confirmation Modal */}
      {showQuitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="glass-panel rounded-2xl p-6 max-w-sm w-full border border-slate-700 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-amber-400">
              <AlertCircle className="w-6 h-6" />
              <h4 className="text-lg font-bold text-white">Abandon Quiz?</h4>
            </div>
            <p className="text-sm text-slate-300">
              Your current progress and streak will be lost. Are you sure you want to return to the dashboard?
            </p>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowQuitModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 text-white font-semibold text-xs border border-slate-700 hover:bg-slate-700"
              >
                Keep Playing
              </button>
              <button
                onClick={onQuit}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 text-white font-semibold text-xs hover:bg-rose-500 shadow-md shadow-rose-600/30"
              >
                Quit Quiz
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
