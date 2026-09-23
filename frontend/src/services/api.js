// API service with resilient fallback to local data if backend is offline

const BASE_URL = '/api';

// Fallback questions (including user''s original 5 console app questions)
const FALLBACK_QUESTIONS = [
  {
    id: 1,
    questionText: "Which data structure uses FIFO (First In First Out) principle?",
    opt1: "Stack", opt2: "Queue", opt3: "Tree", opt4: "Graph",
    answer: "Queue",
    category: "Data Structures", difficulty: "Easy",
    explanation: "A Queue operates on the First In, First Out (FIFO) principle, where elements are inserted at the rear and removed from the front."
  },
  {
    id: 2,
    questionText: "Which sorting algorithm has the best average time complexity?",
    opt1: "Bubble Sort", opt2: "Selection Sort", opt3: "Merge Sort", opt4: "Insertion Sort",
    answer: "Merge Sort",
    category: "Data Structures", difficulty: "Medium",
    explanation: "Merge Sort operates on O(n log n) in all cases (worst, average, best), outperforming quadratic O(n^2) sorts like Bubble, Selection, and Insertion sort."
  },
  {
    id: 3,
    questionText: "Which keyword is used to inherit a class in Java?",
    opt1: "this", opt2: "super", opt3: "extends", opt4: "implements",
    answer: "extends",
    category: "Java Core", difficulty: "Easy",
    explanation: "The 'extends' keyword is used in Java when a child class inherits from a parent superclass. 'implements' is used for interfaces."
  },
  {
    id: 4,
    questionText: "Which data structure is used for recursion internally?",
    opt1: "Queue", opt2: "Array", opt3: "Stack", opt4: "Linked List",
    answer: "Stack",
    category: "Data Structures", difficulty: "Easy",
    explanation: "The runtime call stack uses a Stack (LIFO) structure to preserve function activation frames and local variables during recursive calls."
  },
  {
    id: 5,
    questionText: "Which traversal method uses a queue internally?",
    opt1: "DFS", opt2: "Inorder", opt3: "Postorder", opt4: "BFS",
    answer: "BFS",
    category: "Data Structures", difficulty: "Medium",
    explanation: "Breadth-First Search (BFS) traverses layer by layer using a Queue to keep track of discovered vertices."
  },
  {
    id: 6,
    questionText: "What is the parent class of all classes in Java?",
    opt1: "java.lang.Class", opt2: "java.lang.Object", opt3: "java.lang.System", opt4: "java.lang.Base",
    answer: "java.lang.Object",
    category: "Java Core", difficulty: "Easy",
    explanation: "In Java, every class implicitly inherits from java.lang.Object as its ultimate root ancestor."
  },
  {
    id: 7,
    questionText: "Which HTTP method is considered idempotent and used for full resource updates?",
    opt1: "POST", opt2: "PUT", opt3: "PATCH", opt4: "CONNECT",
    answer: "PUT",
    category: "Web Development", difficulty: "Medium",
    explanation: "PUT replaces the entire resource and is idempotent, meaning multiple identical requests result in the same state."
  },
  {
    id: 8,
    questionText: "In ACID database properties, what does the 'I' stand for?",
    opt1: "Integrity", opt2: "Isolation", opt3: "Immutability", opt4: "Indexing",
    answer: "Isolation",
    category: "Databases & SQL", difficulty: "Easy",
    explanation: "ACID stands for Atomicity, Consistency, Isolation, and Durability. Isolation ensures concurrent transactions do not interfere."
  }
];

let fallbackLeaderboard = [
  { id: 101, playerName: "Alex Chen", score: 5, totalQuestions: 5, percentage: 100.0, timeTakenSeconds: 32, category: "Data Structures", completedAt: new Date(Date.now() - 3600000).toISOString() },
  { id: 102, playerName: "Maria Garcia", score: 5, totalQuestions: 5, percentage: 100.0, timeTakenSeconds: 41, category: "Java Core", completedAt: new Date(Date.now() - 7200000).toISOString() },
  { id: 103, playerName: "Devon Vance", score: 4, totalQuestions: 5, percentage: 80.0, timeTakenSeconds: 38, category: "Web Development", completedAt: new Date(Date.now() - 14400000).toISOString() }
];

export async function fetchRandomQuiz(count = 5, category = '') {
  try {
    const params = new URLSearchParams();
    if (count) params.append('count', count);
    if (category && category !== 'All') params.append('category', category);
    const res = await fetch(`${BASE_URL}/quiz/random?${params.toString()}`);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const data = await res.json();
    if (data && data.length > 0) return data;
  } catch (err) {
    console.warn('Backend unavailable, using fallback quiz questions:', err.message);
  }

  // Fallback
  let pool = FALLBACK_QUESTIONS;
  if (category && category !== 'All') {
    pool = pool.filter(q => q.category.toLowerCase() === category.toLowerCase());
    if (pool.length === 0) pool = FALLBACK_QUESTIONS;
  }
  const shuffled = [...pool].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(count, shuffled.length)).map(q => ({
    id: q.id,
    questionText: q.questionText,
    opt1: q.opt1,
    opt2: q.opt2,
    opt3: q.opt3,
    opt4: q.opt4,
    category: q.category,
    difficulty: q.difficulty
  }));
}

export async function submitQuiz(payload) {
  try {
    const res = await fetch(`${BASE_URL}/quiz/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('Backend unavailable, computing fallback quiz evaluation:', err.message);
  }

  // Fallback evaluation
  let score = 0;
  const evaluations = payload.answers.map(ans => {
    const original = FALLBACK_QUESTIONS.find(q => q.id === ans.questionId) || {
      id: ans.questionId,
      questionText: 'Question ' + ans.questionId,
      opt1: 'A', opt2: 'B', opt3: 'C', opt4: 'D',
      answer: ans.selectedOption,
      explanation: 'Detailed server explanation.'
    };
    const isCorrect = original.answer.trim().toLowerCase() === (ans.selectedOption || '').trim().toLowerCase();
    if (isCorrect) score++;
    return {
      questionId: original.id,
      questionText: original.questionText,
      opt1: original.opt1,
      opt2: original.opt2,
      opt3: original.opt3,
      opt4: original.opt4,
      selectedOption: ans.selectedOption,
      correctOption: original.answer,
      isCorrect,
      explanation: original.explanation
    };
  });

  const total = evaluations.length;
  const percentage = total > 0 ? Math.round((score / total) * 1000) / 10 : 0;
  const grade = percentage >= 100 ? 'S' : percentage >= 80 ? 'A' : percentage >= 60 ? 'B' : percentage >= 40 ? 'C' : 'F';

  const result = {
    score,
    totalQuestions: total,
    percentage,
    passed: percentage >= 60,
    grade,
    timeTakenSeconds: payload.timeTakenSeconds,
    category: payload.category || 'General',
    evaluations
  };

  // Add to local fallback leaderboard
  fallbackLeaderboard.unshift({
    id: Date.now(),
    playerName: payload.playerName || 'Anonymous Challenger',
    score,
    totalQuestions: total,
    percentage,
    timeTakenSeconds: payload.timeTakenSeconds,
    category: payload.category || 'General',
    completedAt: new Date().toISOString()
  });

  return result;
}

export async function fetchCategories() {
  try {
    const res = await fetch(`${BASE_URL}/quiz/categories`);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const data = await res.json();
    if (data && data.length > 0) return data;
  } catch (err) {
    console.warn('Backend categories endpoint unavailable, using fallbacks');
  }
  return ["Data Structures", "Java Core", "Web Development", "Databases & SQL", "DevOps & Cloud"];
}

export async function fetchAllQuestions(category = '') {
  try {
    const url = category && category !== 'All' ? `${BASE_URL}/questions?category=${encodeURIComponent(category)}` : `${BASE_URL}/questions`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('Backend questions list unavailable, using fallbacks');
    if (category && category !== 'All') {
      return FALLBACK_QUESTIONS.filter(q => q.category.toLowerCase() === category.toLowerCase());
    }
    return FALLBACK_QUESTIONS;
  }
}

export async function createQuestion(questionData) {
  try {
    const res = await fetch(`${BASE_URL}/questions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(questionData)
    });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('Backend createQuestion unavailable, creating in fallback memory');
    const newQ = { id: Date.now(), ...questionData };
    FALLBACK_QUESTIONS.push(newQ);
    return newQ;
  }
}

export async function updateQuestion(id, questionData) {
  try {
    const res = await fetch(`${BASE_URL}/questions/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(questionData)
    });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return await res.json();
  } catch (err) {
    const idx = FALLBACK_QUESTIONS.findIndex(q => q.id === id);
    if (idx !== -1) {
      FALLBACK_QUESTIONS[idx] = { id, ...questionData };
      return FALLBACK_QUESTIONS[idx];
    }
    throw err;
  }
}

export async function deleteQuestion(id) {
  try {
    const res = await fetch(`${BASE_URL}/questions/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return true;
  } catch (err) {
    const idx = FALLBACK_QUESTIONS.findIndex(q => q.id === id);
    if (idx !== -1) {
      FALLBACK_QUESTIONS.splice(idx, 1);
      return true;
    }
    throw err;
  }
}

export async function fetchLeaderboard(category = '') {
  try {
    const url = category && category !== 'All' ? `${BASE_URL}/leaderboard?category=${encodeURIComponent(category)}` : `${BASE_URL}/leaderboard`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('Backend leaderboard unavailable, using fallbacks');
    let list = fallbackLeaderboard;
    if (category && category !== 'All') {
      list = list.filter(e => e.category.toLowerCase() === category.toLowerCase());
    }
    return list.slice(0, 10);
  }
}

export async function fetchStats() {
  try {
    const res = await fetch(`${BASE_URL}/leaderboard/stats`);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return await res.json();
  } catch (err) {
    return {
      totalQuestions: FALLBACK_QUESTIONS.length,
      totalQuizzesTaken: fallbackLeaderboard.length,
      averageScorePercentage: 86.7,
      questionsByCategory: {
        "Data Structures": 4,
        "Java Core": 2,
        "Web Development": 1,
        "Databases & SQL": 1
      }
    };
  }
}
