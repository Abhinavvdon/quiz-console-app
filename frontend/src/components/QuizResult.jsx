import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, Clock, CheckCircle2, XCircle, RotateCcw, Share2, Sparkles, BookOpen, Check, HelpCircle } from 'lucide-react';
import { playCelebrationSound } from '../utils/sound';

export default function QuizResult({ result, onPlayAgain, onViewLeaderboard, onExploreCategories }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (result.passed) {
      playCelebrationSound();
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {}
    }
  }, [result]);

  const handleShare = () => {
    const text = `🎯 I scored ${result.score}/${result.totalQuestions} (${result.percentage}%) on QuizCraft in "${result.category}"! Grade: ${result.grade} 🚀`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const getGradeColor = (grade) => {
    switch (grade) {
      case 'S': return 'from-amber-400 to-yellow-500 text-amber-950 border-amber-300';
      case 'A': return 'from-emerald-400 to-teal-500 text-emerald-950 border-emerald-300';
      case 'B': return 'from-blue-400 to-indigo-500 text-indigo-950 border-indigo-300';
      case 'C': return 'from-purple-400 to-pink-500 text-purple-950 border-purple-300';
      default: return 'from-rose-500 to-red-600 text-white border-rose-400';
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-8 px-4 space-y-8 animate-fade-in">
      
      {/* Score Summary Card */}
      <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-slate-700/80 shadow-2xl text-center relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 mb-4">
          <Trophy className="w-3.5 h-3.5 text-amber-400" />
          <span>Quiz Assessment Complete</span>
        </div>

        {/* Grade Badge */}
        <div className="flex justify-center mb-6">
          <div className={`w-24 h-24 rounded-3xl bg-gradient-to-tr ${getGradeColor(result.grade)} border-2 flex flex-col items-center justify-center shadow-xl shadow-indigo-500/20`}>
            <span className="text-4xl font-black">{result.grade}</span>
            <span className="text-[10px] font-bold uppercase tracking-wider opacity-80">Grade</span>
          </div>
        </div>

        <h2 className="text-3xl font-extrabold text-white tracking-tight mb-2">
          {result.passed ? 'Outstanding Performance!' : 'Good Effort! Keep Practicing.'}
        </h2>
        <p className="text-sm text-slate-400 max-w-md mx-auto mb-8">
          Category: <span className="text-indigo-400 font-semibold">{result.category}</span> • Evaluated server-side via Spring Boot 3
        </p>

        {/* Metrics Grid */}
        <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto mb-8">
          <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800">
            <div className="text-xl sm:text-2xl font-black text-white">{result.score}/{result.totalQuestions}</div>
            <div className="text-[11px] text-slate-400 font-medium uppercase mt-0.5">Correct</div>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800">
            <div className="text-xl sm:text-2xl font-black text-indigo-400">{result.percentage}%</div>
            <div className="text-[11px] text-slate-400 font-medium uppercase mt-0.5">Accuracy</div>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800">
            <div className="text-xl sm:text-2xl font-black text-amber-400">{result.timeTakenSeconds}s</div>
            <div className="text-[11px] text-slate-400 font-medium uppercase mt-0.5">Time Taken</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={onPlayAgain}
            className="flex items-center gap-2 py-3 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition-all hover:scale-105"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Play Again</span>
          </button>

          <button
            onClick={handleShare}
            className="flex items-center gap-2 py-3 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-bold text-sm border border-slate-800 transition-all"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
            <span>{copied ? 'Copied to Clipboard!' : 'Share Result'}</span>
          </button>

          <button
            onClick={onViewLeaderboard}
            className="flex items-center gap-2 py-3 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-bold text-sm border border-slate-800 transition-all"
          >
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>Leaderboard</span>
          </button>
        </div>

      </div>

      {/* Detailed Question Review */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-400" />
            <span>Detailed Answer Breakdown & Explanations</span>
          </h3>
          <span className="text-xs text-slate-400">
            {result.evaluations ? result.evaluations.length : 0} Questions Evaluated
          </span>
        </div>

        <div className="space-y-4">
          {result.evaluations && result.evaluations.map((ev, idx) => (
            <div
              key={ev.questionId || idx}
              className={`p-5 rounded-2xl border transition-all ${
                ev.isCorrect
                  ? 'glass-panel border-emerald-500/30 bg-emerald-950/10'
                  : 'glass-panel border-rose-500/30 bg-rose-950/10'
              }`}
            >
              {/* Question Header */}
              <div className="flex items-start justify-between gap-4 mb-3">
                <span className="text-sm font-bold text-white leading-snug">
                  {idx + 1}. {ev.questionText}
                </span>
                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold shrink-0 ${
                  ev.isCorrect
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                }`}>
                  {ev.isCorrect ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Correct</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Incorrect</span>
                    </>
                  )}
                </span>
              </div>

              {/* Selections Comparison */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs mb-3 font-medium">
                <div className={`p-2.5 rounded-xl border ${
                  ev.isCorrect
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                }`}>
                  <span className="opacity-70 block text-[10px] uppercase">Your Choice:</span>
                  <span className="font-bold">{ev.selectedOption || '(No answer provided)'}</span>
                </div>

                {!ev.isCorrect && (
                  <div className="p-2.5 rounded-xl border bg-emerald-500/10 border-emerald-500/30 text-emerald-300">
                    <span className="opacity-70 block text-[10px] uppercase">Correct Answer:</span>
                    <span className="font-bold">{ev.correctOption}</span>
                  </div>
                )}
              </div>

              {/* Technical Explanation */}
              {ev.explanation && (
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                  <HelpCircle className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-200">Explanation: </strong>
                    {ev.explanation}
                  </div>
                </div>
              )}

            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
