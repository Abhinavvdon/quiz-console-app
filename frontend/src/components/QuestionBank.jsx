import React, { useState, useEffect } from 'react';
import { Database, Plus, Search, Filter, Trash2, Edit3, X, Check, AlertCircle } from 'lucide-react';
import { fetchAllQuestions, createQuestion, updateQuestion, deleteQuestion, fetchCategories } from '../services/api';

export default function QuestionBank({ showToast }) {
  const [questions, setQuestions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [formData, setFormData] = useState({
    questionText: '',
    opt1: '',
    opt2: '',
    opt3: '',
    opt4: '',
    answer: '',
    category: 'Java Core',
    difficulty: 'Easy',
    explanation: ''
  });

  const loadData = async () => {
    setLoading(true);
    try {
      const [qs, cats] = await Promise.all([
        fetchAllQuestions(selectedCategory),
        fetchCategories()
      ]);
      setQuestions(qs || []);
      setCategories(cats || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [selectedCategory]);

  const handleOpenAdd = () => {
    setEditingQuestion(null);
    setFormData({
      questionText: '',
      opt1: '',
      opt2: '',
      opt3: '',
      opt4: '',
      answer: '',
      category: categories[0] || 'Java Core',
      difficulty: 'Easy',
      explanation: ''
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (q) => {
    setEditingQuestion(q);
    setFormData({
      questionText: q.questionText,
      opt1: q.opt1,
      opt2: q.opt2,
      opt3: q.opt3,
      opt4: q.opt4,
      answer: q.answer,
      category: q.category,
      difficulty: q.difficulty,
      explanation: q.explanation || ''
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this question?')) return;
    try {
      await deleteQuestion(id);
      setQuestions(prev => prev.filter(q => q.id !== id));
      if (showToast) showToast('Question deleted successfully');
    } catch (e) {
      alert('Failed to delete question');
    }
  };

  const handleSubmitModal = async (e) => {
    e.preventDefault();
    if (!formData.questionText || !formData.opt1 || !formData.opt2 || !formData.opt3 || !formData.opt4 || !formData.answer) {
      alert('Please fill in all required question options and specify the correct answer');
      return;
    }

    try {
      if (editingQuestion) {
        const updated = await updateQuestion(editingQuestion.id, formData);
        setQuestions(prev => prev.map(q => q.id === editingQuestion.id ? updated : q));
        if (showToast) showToast('Question updated successfully!');
      } else {
        const created = await createQuestion(formData);
        setQuestions(prev => [created, ...prev]);
        if (showToast) showToast('New question created in Question Bank!');
      }
      setIsModalOpen(false);
    } catch (e) {
      alert('Error saving question: ' + e.message);
    }
  };

  const filteredQuestions = questions.filter(q => {
    const matchesSearch = q.questionText.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (q.category && q.category.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesSearch;
  });

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Question Bank Manager</h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-semibold">
              Admin CRUD
            </span>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Browse, search, add, edit, and maintain quiz questions stored in Spring Boot 3 & H2.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          <span>Add Question</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search questions or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400 hidden sm:inline" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
          >
            <option value="All">All Categories ({questions.length})</option>
            {categories.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Questions List */}
      {loading ? (
        <div className="text-center py-16 text-slate-400">Loading Question Bank...</div>
      ) : filteredQuestions.length === 0 ? (
        <div className="glass-panel rounded-2xl p-12 text-center text-slate-400 border border-slate-800">
          No questions found matching your criteria.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {filteredQuestions.map((q) => (
            <div
              key={q.id}
              className="glass-panel rounded-2xl p-5 border border-slate-800/80 hover:border-slate-700 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
            >
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    {q.category}
                  </span>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                    q.difficulty === 'Hard'
                      ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                      : q.difficulty === 'Medium'
                      ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                  }`}>
                    {q.difficulty}
                  </span>
                  <span className="text-xs text-slate-400">ID #{q.id}</span>
                </div>

                <h4 className="text-base font-semibold text-white leading-snug">
                  {q.questionText}
                </h4>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-slate-400">
                  <span className={q.answer === q.opt1 ? 'text-emerald-400 font-bold' : ''}>A: {q.opt1}</span>
                  <span className={q.answer === q.opt2 ? 'text-emerald-400 font-bold' : ''}>B: {q.opt2}</span>
                  <span className={q.answer === q.opt3 ? 'text-emerald-400 font-bold' : ''}>C: {q.opt3}</span>
                  <span className={q.answer === q.opt4 ? 'text-emerald-400 font-bold' : ''}>D: {q.opt4}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 self-end md:self-center">
                <button
                  onClick={() => handleOpenEdit(q)}
                  className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-indigo-300 hover:border-indigo-500/40 transition-colors"
                  title="Edit Question"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(q.id)}
                  className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-rose-400 hover:border-rose-500/40 transition-colors"
                  title="Delete Question"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in overflow-y-auto">
          <div className="glass-panel rounded-3xl p-6 sm:p-8 max-w-xl w-full border border-slate-700 shadow-2xl space-y-5 my-8">
            
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-white">
                {editingQuestion ? 'Edit Question' : 'Add New Question'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitModal} className="space-y-4">
              
              {/* Question Text */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Question Text *</label>
                <textarea
                  required
                  rows={2}
                  value={formData.questionText}
                  onChange={(e) => setFormData({ ...formData, questionText: e.target.value })}
                  placeholder="e.g. Which keyword prevents a method from being overridden in Java?"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
                />
              </div>

              {/* Category & Difficulty */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
                  >
                    {categories.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                    <option value="General">General</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Difficulty *</label>
                  <select
                    value={formData.difficulty}
                    onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
              </div>

              {/* 4 Options */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 block">4 Options (Select radio of correct answer) *</label>
                
                {['opt1', 'opt2', 'opt3', 'opt4'].map((optKey, idx) => (
                  <div key={optKey} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="correctAnswerPicker"
                      checked={formData.answer === formData[optKey] && formData[optKey] !== ''}
                      onChange={() => setFormData({ ...formData, answer: formData[optKey] })}
                      className="text-indigo-600 focus:ring-0 w-4 h-4 cursor-pointer"
                    />
                    <input
                      type="text"
                      required
                      placeholder={`Option ${idx + 1}`}
                      value={formData[optKey]}
                      onChange={(e) => {
                        const val = e.target.value;
                        const prevVal = formData[optKey];
                        const newAnswer = formData.answer === prevVal ? val : formData.answer;
                        setFormData({ ...formData, [optKey]: val, answer: newAnswer });
                      }}
                      className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                ))}
              </div>

              {/* Selected Answer Confirmation */}
              <div className="p-2.5 rounded-xl bg-indigo-950/30 border border-indigo-500/30 text-xs text-indigo-300">
                <strong>Configured Answer: </strong>
                {formData.answer ? (
                  <span className="font-bold text-white">{formData.answer}</span>
                ) : (
                  <span className="text-rose-400">Click radio button next to correct option</span>
                )}
              </div>

              {/* Explanation */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Explanation (Optional)</label>
                <textarea
                  rows={2}
                  value={formData.explanation}
                  onChange={(e) => setFormData({ ...formData, explanation: e.target.value })}
                  placeholder="Explain why this is the correct answer..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
                />
              </div>

              {/* Modal Buttons */}
              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-sm font-semibold hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold shadow-lg shadow-indigo-600/30"
                >
                  {editingQuestion ? 'Update Question' : 'Save Question'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
