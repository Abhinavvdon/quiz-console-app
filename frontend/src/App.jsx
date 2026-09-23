import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroHome from './components/HeroHome';
import CategoryPicker from './components/CategoryPicker';
import QuizGame from './components/QuizGame';
import QuizResult from './components/QuizResult';
import QuestionBank from './components/QuestionBank';
import Leaderboard from './components/Leaderboard';
import { fetchRandomQuiz, submitQuiz } from './services/api';
import { Sparkles, Terminal, Check } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'categories' | 'bank' | 'leaderboard'
  const [quizSession, setQuizSession] = useState(null); // null | { status: 'loading' | 'playing' | 'result', questions, config, result }
  const [playerName, setPlayerName] = useState(() => {
    return localStorage.getItem('quizcraft_player') || 'Challenger';
  });
  const [soundOn, setSoundOn] = useState(true);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleStartQuiz = async (config) => {
    setQuizSession({ status: 'loading', config });
    try {
      const questions = await fetchRandomQuiz(config.count || 5, config.category || '');
      if (!questions || questions.length === 0) {
        showToast('No questions found for this selection. Try another category!');
        setQuizSession(null);
        return;
      }
      setQuizSession({
        status: 'playing',
        questions,
        config
      });
    } catch (err) {
      showToast('Could not load quiz questions.');
      setQuizSession(null);
    }
  };

  const handleFinishQuiz = async (submission) => {
    setQuizSession(prev => ({ ...prev, status: 'evaluating' }));
    try {
      const payload = {
        playerName,
        category: submission.category,
        timeTakenSeconds: submission.timeTakenSeconds,
        answers: submission.answers
      };
      const result = await submitQuiz(payload);
      setQuizSession({
        status: 'result',
        result,
        config: quizSession?.config
      });
    } catch (err) {
      showToast('Error evaluating quiz submission.');
      setQuizSession(null);
    }
  };

  const handleQuitQuiz = () => {
    setQuizSession(null);
    setActiveTab('home');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-indigo-500/30">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-2xl bg-indigo-600 text-white font-medium text-sm shadow-2xl shadow-indigo-600/40 border border-indigo-400/40 animate-bounce">
          <Check className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Container */}
      <div>
        <Navbar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setQuizSession(null);
            setActiveTab(tab);
          }}
          soundOn={soundOn}
          setSoundOn={setSoundOn}
        />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
          
          {/* Active Quiz Overlay / Flow */}
          {quizSession ? (
            <div>
              {quizSession.status === 'loading' && (
                <div className="text-center py-24 space-y-4">
                  <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                  <p className="text-sm font-semibold text-slate-300">Generating Randomized Anti-Cheat Assessment...</p>
                </div>
              )}

              {quizSession.status === 'evaluating' && (
                <div className="text-center py-24 space-y-4">
                  <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                  <p className="text-sm font-semibold text-slate-300">Server-Side Evaluating & Scoring Answers...</p>
                </div>
              )}

              {quizSession.status === 'playing' && (
                <QuizGame
                  questions={quizSession.questions}
                  config={quizSession.config}
                  onFinish={handleFinishQuiz}
                  onQuit={handleQuitQuiz}
                />
              )}

              {quizSession.status === 'result' && (
                <QuizResult
                  result={quizSession.result}
                  onPlayAgain={() => handleStartQuiz(quizSession.config)}
                  onViewLeaderboard={() => {
                    setQuizSession(null);
                    setActiveTab('leaderboard');
                  }}
                  onExploreCategories={() => {
                    setQuizSession(null);
                    setActiveTab('categories');
                  }}
                />
              )}
            </div>
          ) : (
            <div>
              {activeTab === 'home' && (
                <HeroHome
                  onStartQuiz={handleStartQuiz}
                  onNavigateCategories={() => setActiveTab('categories')}
                  playerName={playerName}
                  setPlayerName={setPlayerName}
                />
              )}

              {activeTab === 'categories' && (
                <CategoryPicker onStartQuiz={handleStartQuiz} />
              )}

              {activeTab === 'bank' && (
                <QuestionBank showToast={showToast} />
              )}

              {activeTab === 'leaderboard' && (
                <Leaderboard />
              )}
            </div>
          )}

        </main>
      </div>

      {/* Global Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950/80 py-8 px-4 mt-16">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-indigo-400" />
            <span>Built by <strong>Abhinav</strong> • Java 21 LTS | Spring Boot 3 | React | Tailwind CSS</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="http://localhost:8085/swagger-ui.html"
              target="_blank"
              rel="noreferrer"
              className="hover:text-indigo-400 transition-colors"
            >
              OpenAPI / Swagger
            </a>
            <a
              href="http://localhost:8085/h2-console"
              target="_blank"
              rel="noreferrer"
              className="hover:text-indigo-400 transition-colors"
            >
              H2 Console
            </a>
            <a
              href="https://github.com/Abhinavvdon/quiz-console-app"
              target="_blank"
              rel="noreferrer"
              className="hover:text-indigo-400 transition-colors"
            >
              GitHub Source
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}
