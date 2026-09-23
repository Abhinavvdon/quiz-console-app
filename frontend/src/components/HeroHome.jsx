import React, { useState, useEffect } from 'react';
import { Play, Zap, BookOpen, Clock, ShieldCheck, Trophy, Sparkles, ChevronRight, User, Terminal } from 'lucide-react';
import { fetchStats } from '../services/api';

export default function HeroHome({ onStartQuiz, onNavigateCategories, playerName, setPlayerName }) {
  const [stats, setStats] = useState({
    totalQuestions: 26,
    totalQuizzesTaken: 4,
    averageScorePercentage: 88.5
  });

  useEffect(() => {
    fetchStats().then(data => {
      if (data) setStats(data);
    }).catch(() => {});
  }, []);

  return (
    <div className="space-y-12 py-6 sm:py-10">
      
      {/* Hero Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto px-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold tracking-wide shadow-sm">
          <Terminal className="w-3.5 h-3.5 text-indigo-400" />
          <span>Evolved from Java Console App to Full-Stack Enterprise Platform</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Test Your Tech Skills with <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">QuizCraft</span>
        </h1>

        <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Engineered with <strong className="text-indigo-300 font-semibold">Java 21 / Spring Boot 3</strong> REST backend and a responsive <strong className="text-purple-300 font-semibold">React</strong> frontend. Featuring server-side anti-cheat evaluation, live timers, and an extensible question bank.
        </p>

        {/* Player Name Input */}
        <div className="pt-2 max-w-md mx-auto">
          <div className="glass-panel p-2 rounded-2xl flex items-center gap-2 shadow-xl shadow-black/40 border border-slate-700/60">
            <div className="pl-3 text-slate-400">
              <User className="w-5 h-5 text-indigo-400" />
            </div>
            <input
              type="text"
              placeholder="Enter your challenger name..."
              value={playerName}
              onChange={(e) => {
                setPlayerName(e.target.value);
                localStorage.setItem('quizcraft_player', e.target.value);
              }}
              className="bg-transparent border-0 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-0 flex-1 px-2 py-1.5"
            />
          </div>
          <p className="text-[11px] text-slate-400 mt-1.5 text-center">Your name will be recorded on the global leaderboard</p>
        </div>
      </div>

      {/* Game Mode Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto px-4">
        
        {/* Quick Play */}
        <div className="glass-panel rounded-2xl p-6 relative overflow-hidden group hover:border-indigo-500/50 transition-all duration-300 flex flex-col justify-between hover:shadow-2xl hover:shadow-indigo-500/10">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all"></div>
          <div>
            <div className="w-12 h-12 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-4 group-hover:scale-110 transition-transform">
              <Zap className="w-6 h-6" />
            </div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-xl font-bold text-white">Quick Play</h3>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Classic
              </span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              Dive right into a 5-question mix covering Core Java, Data Structures, and System Design. Rapid evaluation & instant results.
            </p>
          </div>
          <button
            onClick={() => onStartQuiz({ count: 5, category: '', timed: false, title: 'Quick Play' })}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold text-sm shadow-lg shadow-indigo-600/25 transition-all group-hover:translate-y-[-2px]"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Launch Quick Quiz</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Category Drills */}
        <div className="glass-panel rounded-2xl p-6 relative overflow-hidden group hover:border-purple-500/50 transition-all duration-300 flex flex-col justify-between hover:shadow-2xl hover:shadow-purple-500/10">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-all"></div>
          <div>
            <div className="w-12 h-12 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-4 group-hover:scale-110 transition-transform">
              <BookOpen className="w-6 h-6" />
            </div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-xl font-bold text-white">Category Drill</h3>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">
                Focused
              </span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              Pick a domain: Data Structures & Algorithms, Core Java, Web APIs, Databases & SQL, or DevOps & Cloud.
            </p>
          </div>
          <button
            onClick={onNavigateCategories}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 hover:border-purple-500/40 transition-all group-hover:translate-y-[-2px]"
          >
            <BookOpen className="w-4 h-4" />
            <span>Browse Categories</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Timed Challenge */}
        <div className="glass-panel rounded-2xl p-6 relative overflow-hidden group hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between hover:shadow-2xl hover:shadow-amber-500/10">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-all"></div>
          <div>
            <div className="w-12 h-12 rounded-xl bg-amber-600/20 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-4 group-hover:scale-110 transition-transform">
              <Clock className="w-6 h-6" />
            </div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-xl font-bold text-white">Timed Blitz</h3>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                15s Clock
              </span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              Race against the clock! 15 seconds per question with animated timer bars and streak multipliers for high scores.
            </p>
          </div>
          <button
            onClick={() => onStartQuiz({ count: 5, category: '', timed: true, title: 'Timed Blitz' })}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 font-bold text-sm shadow-lg shadow-amber-600/25 transition-all group-hover:translate-y-[-2px]"
          >
            <Clock className="w-4 h-4" />
            <span>Start Blitz Challenge</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Platform Live Stats Bar */}
      <div className="max-w-4xl mx-auto px-4">
        <div className="glass-card rounded-2xl p-6 grid grid-cols-3 divide-x divide-slate-800 text-center">
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white">{stats.totalQuestions || 26}+</div>
            <div className="text-xs text-slate-400 font-medium uppercase tracking-wider mt-1">Question Bank</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-indigo-400">{stats.totalQuizzesTaken || 0}</div>
            <div className="text-xs text-slate-400 font-medium uppercase tracking-wider mt-1">Quizzes Evaluated</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">
              {stats.averageScorePercentage ? `${stats.averageScorePercentage}%` : '85%'}
            </div>
            <div className="text-xs text-slate-400 font-medium uppercase tracking-wider mt-1">Average Accuracy</div>
          </div>
        </div>
      </div>

      {/* Architecture Highlights (For Resume Reviewers) */}
      <div className="max-w-5xl mx-auto px-4 pt-4">
        <div className="border-t border-slate-800/80 pt-8">
          <h4 className="text-xs uppercase font-bold tracking-widest text-slate-400 text-center mb-6">
            Architecture Highlights & Resume Specifications
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
            
            <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
              <div className="flex items-center gap-2 font-semibold text-white text-sm mb-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Anti-Cheat DTO Layer
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Answers are kept strictly server-side. Question payloads omit answer keys to prevent client-side inspection.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
              <div className="flex items-center gap-2 font-semibold text-white text-sm mb-1.5">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                OpenAPI 3 / Swagger
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Interactive API documentation available at <code className="text-indigo-300">/swagger-ui.html</code> with standardized RFC error schemas.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
              <div className="flex items-center gap-2 font-semibold text-white text-sm mb-1.5">
                <Terminal className="w-4 h-4 text-purple-400" />
                Spring Data JPA & H2
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Zero-friction persistence with custom query filtering, distinct categories, and built-in database console.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
              <div className="flex items-center gap-2 font-semibold text-white text-sm mb-1.5">
                <Trophy className="w-4 h-4 text-amber-400" />
                Live Scoring & Streaks
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Tracks accuracy percentages, completion times, letter grades (S to F), and synthesized audio cues.
              </p>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}
