import { BarChart3, TrendingUp, Target, Clock, CheckCircle2, XCircle, ArrowUp, ArrowDown, Minus, BrainCircuit, BookOpen } from 'lucide-react';

const quizHistory = [
  { date: 'Mar 14', topic: 'Binary Trees', score: 92, time: '4:30', trend: 'up' },
  { date: 'Mar 12', topic: 'Dynamic Programming', score: 78, time: '6:15', trend: 'down' },
  { date: 'Mar 10', topic: 'React Hooks', score: 95, time: '3:45', trend: 'up' },
  { date: 'Mar 8', topic: 'SQL Queries', score: 65, time: '5:20', trend: 'down' },
  { date: 'Mar 6', topic: 'Sorting Algorithms', score: 88, time: '4:10', trend: 'up' },
  { date: 'Mar 4', topic: 'Graph Theory', score: 72, time: '7:00', trend: 'same' },
];

const subjectScores = [
  { subject: 'DSA', score: 85, color: 'bg-violet-500', text: 'text-violet-400' },
  { subject: 'Machine Learning', score: 72, color: 'bg-cyan-500', text: 'text-cyan-400' },
  { subject: 'React', score: 93, color: 'bg-emerald-500', text: 'text-emerald-400' },
  { subject: 'Database', score: 68, color: 'bg-amber-500', text: 'text-amber-400' },
  { subject: 'Networks', score: 78, color: 'bg-pink-500', text: 'text-pink-400' },
  { subject: 'OS', score: 55, color: 'bg-purple-500', text: 'text-purple-400' },
];

const strengths = ['Binary Trees', 'React Hooks', 'Sorting Algorithms', 'Arrays'];
const weaknesses = ['Dynamic Programming', 'Graph Theory', 'SQL Joins', 'OS Concepts'];

export default function Analytics() {
  const overallScore = 79;

  return (
    <div className="min-h-screen pt-20 pb-10 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">📊 Analytics Dashboard</h1>
          <p className="text-surface-200/50">Track your learning progress and identify areas for improvement.</p>
        </div>

        {/* Top Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Overall Score', value: '79%', icon: Target, color: 'from-violet-500 to-indigo-500', change: '+5%' },
            { label: 'Quizzes Taken', value: '34', icon: BrainCircuit, color: 'from-cyan-500 to-blue-500', change: '+8' },
            { label: 'Avg. Time/Quiz', value: '5:10', icon: Clock, color: 'from-emerald-500 to-teal-500', change: '-0:30' },
            { label: 'Study Hours', value: '127', icon: BookOpen, color: 'from-amber-500 to-orange-500', change: '+12' },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="card-hover">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 bg-gradient-to-br ${s.color} rounded-xl flex items-center justify-center shadow-lg`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="badge-success text-[10px]">{s.change}</span>
                </div>
                <div className="text-2xl font-bold text-white">{s.value}</div>
                <div className="text-xs text-surface-200/50">{s.label}</div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Score Gauge + Subject Bars */}
          <div className="lg:col-span-2 space-y-6">
            {/* Overall Score Gauge */}
            <div className="card">
              <h2 className="section-title mb-4">Overall Performance</h2>
              <div className="flex flex-col sm:flex-row items-center gap-8">
                <div className="relative w-32 h-32">
                  <svg className="w-32 h-32 -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(99,102,241,0.1)" strokeWidth="8" />
                    <circle cx="50" cy="50" r="42" fill="none" stroke="url(#scoreGrad)" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${overallScore * 2.64} 264`} />
                  </svg>
                  <svg width="0" height="0"><defs><linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%"><stop offset="0%" stopColor="#818cf8" /><stop offset="100%" stopColor="#ec4899" /></linearGradient></defs></svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold text-white">{overallScore}%</span>
                    <span className="text-[10px] text-surface-200/40">Overall</span>
                  </div>
                </div>
                <div className="flex-1 w-full">
                  <h3 className="text-sm font-semibold text-white mb-3">Performance by Subject</h3>
                  <div className="space-y-3">
                    {subjectScores.map((s) => (
                      <div key={s.subject} className="flex items-center gap-3">
                        <span className={`text-sm font-medium w-28 truncate ${s.text}`}>{s.subject}</span>
                        <div className="flex-1 h-3 bg-surface-800 rounded-full overflow-hidden">
                          <div className={`h-full ${s.color} rounded-full`} style={{ width: `${s.score}%` }} />
                        </div>
                        <span className="text-sm font-bold text-white w-10 text-right">{s.score}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Quiz History */}
            <div className="card">
              <h2 className="section-title mb-4">Quiz History</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-surface-200/40 border-b border-primary-500/10">
                      <th className="text-left pb-3 font-medium">Date</th>
                      <th className="text-left pb-3 font-medium">Topic</th>
                      <th className="text-left pb-3 font-medium">Score</th>
                      <th className="text-left pb-3 font-medium">Time</th>
                      <th className="text-left pb-3 font-medium">Trend</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-primary-500/5">
                    {quizHistory.map((q, i) => (
                      <tr key={i} className="hover:bg-surface-700/20 transition-colors">
                        <td className="py-3 text-surface-200/60">{q.date}</td>
                        <td className="py-3 text-white font-medium">{q.topic}</td>
                        <td className="py-3">
                          <span className={`font-bold ${q.score >= 80 ? 'text-emerald-400' : q.score >= 60 ? 'text-amber-400' : 'text-red-400'}`}>{q.score}%</span>
                        </td>
                        <td className="py-3 text-surface-200/60">{q.time}</td>
                        <td className="py-3">
                          {q.trend === 'up' && <ArrowUp className="w-4 h-4 text-emerald-400" />}
                          {q.trend === 'down' && <ArrowDown className="w-4 h-4 text-red-400" />}
                          {q.trend === 'same' && <Minus className="w-4 h-4 text-surface-200/40" />}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="space-y-6">
            {/* Strengths */}
            <div className="card">
              <h2 className="section-title flex items-center gap-2 mb-4"><CheckCircle2 className="w-5 h-5 text-emerald-400" />Strengths</h2>
              <div className="flex flex-wrap gap-2">
                {strengths.map((s) => (
                  <span key={s} className="badge-success">{s}</span>
                ))}
              </div>
            </div>

            {/* Weaknesses */}
            <div className="card">
              <h2 className="section-title flex items-center gap-2 mb-4"><XCircle className="w-5 h-5 text-red-400" />Areas to Improve</h2>
              <div className="flex flex-wrap gap-2">
                {weaknesses.map((w) => (
                  <span key={w} className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-red-500/20 text-red-300 border border-red-500/30">{w}</span>
                ))}
              </div>
            </div>

            {/* Trends Placeholder */}
            <div className="card">
              <h2 className="section-title flex items-center gap-2 mb-4"><TrendingUp className="w-5 h-5 text-primary-400" />Score Trend</h2>
              <div className="h-40 bg-surface-800/50 rounded-xl border border-primary-500/10 flex items-center justify-center">
                <div className="flex items-end gap-2 h-24">
                  {[65, 72, 78, 85, 82, 88, 92, 79].map((v, i) => (
                    <div key={i} className="w-6 bg-gradient-to-t from-primary-600 to-primary-400 rounded-t-md transition-all hover:opacity-80" style={{ height: `${v}%` }} title={`${v}%`} />
                  ))}
                </div>
              </div>
              <div className="flex justify-between mt-2 text-[10px] text-surface-200/30 px-1">
                <span>Week 1</span><span>Week 8</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
