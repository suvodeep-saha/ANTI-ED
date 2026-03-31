import { useState, useEffect, useCallback } from 'react';
import { BrainCircuit, Clock, CheckCircle2, XCircle, ArrowRight, RotateCcw, Sparkles, Trophy, Target, Zap } from 'lucide-react';

const quizData = [
  { q: 'What is the time complexity of binary search?', options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], correct: 1 },
  { q: 'Which data structure uses LIFO principle?', options: ['Queue', 'Array', 'Stack', 'Linked List'], correct: 2 },
  { q: 'What is the worst-case time complexity of QuickSort?', options: ['O(n log n)', 'O(n)', 'O(n²)', 'O(log n)'], correct: 2 },
  { q: 'Which algorithm is used to find the shortest path in a weighted graph?', options: ['DFS', 'BFS', 'Dijkstra\'s', 'Prim\'s'], correct: 2 },
  { q: 'What is the space complexity of merge sort?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], correct: 2 },
  { q: 'Which of the following is not a stable sorting algorithm?', options: ['Merge Sort', 'Bubble Sort', 'Quick Sort', 'Insertion Sort'], correct: 2 },
  { q: 'What data structure is used in BFS?', options: ['Stack', 'Queue', 'Heap', 'Array'], correct: 1 },
  { q: 'What is a complete binary tree?', options: ['All leaves at same level', 'Every node has 2 children', 'All levels filled except possibly last', 'Height is log n'], correct: 2 },
];

export default function QuizPage() {
  const [phase, setPhase] = useState('start'); // start, loading, quiz, result
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [timeLeft, setTimeLeft] = useState(120);
  const [loadProgress, setLoadProgress] = useState(0);

  const totalQ = quizData.length;

  // Loading animation
  useEffect(() => {
    if (phase !== 'loading') return;
    const interval = setInterval(() => {
      setLoadProgress((p) => {
        if (p >= 100) { clearInterval(interval); setTimeout(() => setPhase('quiz'), 300); return 100; }
        return p + 2;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [phase]);

  // Timer
  useEffect(() => {
    if (phase !== 'quiz') return;
    if (timeLeft <= 0) { setPhase('result'); return; }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, timeLeft]);

  const handleSelect = (i) => setSelected(i);
  const handleNext = () => {
    if (selected !== null) setAnswers((a) => ({ ...a, [current]: selected }));
    setSelected(answers[current + 1] ?? null);
    if (current < totalQ - 1) setCurrent((c) => c + 1);
    else setPhase('result');
  };
  const handlePrev = () => { if (current > 0) { setCurrent((c) => c - 1); setSelected(answers[current - 1] ?? null); } };

  const score = Object.entries(answers).filter(([k, v]) => quizData[k]?.correct === v).length;
  const pct = Math.round((score / totalQ) * 100);
  const formatTime = (s) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  const restart = () => { setPhase('start'); setCurrent(0); setAnswers({}); setSelected(null); setTimeLeft(120); setLoadProgress(0); };

  if (phase === 'start') return (
    <div className="min-h-screen pt-20 flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-accent-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary-500/30 animate-bounce-gentle">
          <BrainCircuit className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-3">AI Quiz Generator</h1>
        <p className="text-surface-200/50 mb-8">Our AI will generate personalized quiz questions from your study material. Test your knowledge and track your progress!</p>
        <div className="card mb-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div><div className="text-2xl font-bold gradient-text">{totalQ}</div><div className="text-xs text-surface-200/40">Questions</div></div>
            <div><div className="text-2xl font-bold gradient-text">2:00</div><div className="text-xs text-surface-200/40">Minutes</div></div>
            <div><div className="text-2xl font-bold gradient-text">MCQ</div><div className="text-xs text-surface-200/40">Format</div></div>
          </div>
        </div>
        <button onClick={() => setPhase('loading')} className="btn-primary text-lg px-8 py-4 flex items-center gap-3 mx-auto group">
          <Sparkles className="w-5 h-5" />Generate Quiz with AI<ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );

  if (phase === 'loading') return (
    <div className="min-h-screen pt-20 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-accent-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary-500/30 animate-spin-slow">
          <BrainCircuit className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">AI is generating your quiz...</h2>
        <p className="text-surface-200/50 mb-8">Analyzing study material and creating questions</p>
        <div className="w-full h-3 bg-surface-800 rounded-full overflow-hidden mb-3">
          <div className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full transition-all duration-100" style={{ width: `${loadProgress}%` }} />
        </div>
        <span className="text-sm text-primary-400">{loadProgress}%</span>
      </div>
    </div>
  );

  if (phase === 'result') return (
    <div className="min-h-screen pt-20 flex items-center justify-center px-4">
      <div className="max-w-lg w-full">
        <div className="card text-center p-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 to-accent-500/10" />
          <div className="relative z-10">
            <div className="w-24 h-24 mx-auto mb-6 relative">
              <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="none" stroke="rgba(99,102,241,0.1)" strokeWidth="8" /><circle cx="50" cy="50" r="45" fill="none" stroke="url(#g)" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${pct * 2.83} 283`} /></svg>
              <svg width="0" height="0"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#818cf8" /><stop offset="100%" stopColor="#ec4899" /></linearGradient></defs></svg>
              <div className="absolute inset-0 flex items-center justify-center"><span className="text-2xl font-bold text-white">{pct}%</span></div>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">{pct >= 80 ? '🎉 Excellent!' : pct >= 50 ? '👍 Good Job!' : '📚 Keep Studying!'}</h2>
            <p className="text-surface-200/50 mb-6">You scored {score} out of {totalQ} questions correctly</p>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="card p-3"><CheckCircle2 className="w-5 h-5 text-emerald-400 mx-auto mb-1" /><div className="text-lg font-bold text-white">{score}</div><div className="text-[10px] text-surface-200/40">Correct</div></div>
              <div className="card p-3"><XCircle className="w-5 h-5 text-red-400 mx-auto mb-1" /><div className="text-lg font-bold text-white">{totalQ - score}</div><div className="text-[10px] text-surface-200/40">Wrong</div></div>
              <div className="card p-3"><Clock className="w-5 h-5 text-primary-400 mx-auto mb-1" /><div className="text-lg font-bold text-white">{formatTime(120 - timeLeft)}</div><div className="text-[10px] text-surface-200/40">Time</div></div>
            </div>
            <div className="space-y-2 mb-6 text-left max-h-48 overflow-y-auto">
              {quizData.map((q, i) => (
                <div key={i} className={`flex items-center gap-2 p-2 rounded-lg text-sm ${answers[i] === q.correct ? 'bg-emerald-500/10 text-emerald-300' : 'bg-red-500/10 text-red-300'}`}>
                  {answers[i] === q.correct ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <XCircle className="w-4 h-4 shrink-0" />}
                  <span className="truncate">{q.q}</span>
                </div>
              ))}
            </div>
            <button onClick={restart} className="btn-primary flex items-center gap-2 mx-auto"><RotateCcw className="w-4 h-4" />Try Again</button>
          </div>
        </div>
      </div>
    </div>
  );

  // Quiz phase
  const q = quizData[current];
  return (
    <div className="min-h-screen pt-20 pb-10 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="card mb-4 p-3">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-surface-200/50">Question {current + 1}/{totalQ}</span>
            <div className="flex items-center gap-2"><Clock className={`w-4 h-4 ${timeLeft < 30 ? 'text-red-400' : 'text-primary-400'}`} /><span className={`text-sm font-mono font-bold ${timeLeft < 30 ? 'text-red-400' : 'text-white'}`}>{formatTime(timeLeft)}</span></div>
          </div>
          <div className="w-full h-2 bg-surface-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full transition-all" style={{ width: `${((current + 1) / totalQ) * 100}%` }} />
          </div>
        </div>
        <div className="card mb-6">
          <h2 className="text-lg font-semibold text-white mb-6">{q.q}</h2>
          <div className="space-y-3">
            {q.options.map((opt, i) => (
              <button key={i} onClick={() => handleSelect(i)} className={`w-full text-left p-4 rounded-xl border transition-all ${selected === i ? 'bg-primary-600/20 border-primary-500 text-white' : 'bg-surface-800/30 border-primary-500/10 text-surface-200/70 hover:border-primary-500/30 hover:bg-surface-700/30'}`}>
                <span className="font-medium">{String.fromCharCode(65 + i)}. {opt}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="flex justify-between">
          <button onClick={handlePrev} disabled={current === 0} className="btn-secondary disabled:opacity-30">← Previous</button>
          <button onClick={handleNext} disabled={selected === null} className="btn-primary flex items-center gap-2 disabled:opacity-30">{current === totalQ - 1 ? 'Submit' : 'Next'} <ArrowRight className="w-4 h-4" /></button>
        </div>
      </div>
    </div>
  );
}
