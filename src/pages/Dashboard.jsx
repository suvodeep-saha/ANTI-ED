import { useState } from 'react';
import {
  BookOpen,
  Clock,
  Trophy,
  Flame,
  Star,
  TrendingUp,
  ChevronRight,
  Play,
  CheckCircle2,
  Award,
  Target,
  Zap,
  BarChart3,
  BrainCircuit,
  X,
  Maximize2,
  Volume2,
  Settings,
} from 'lucide-react';

const courses = [
  { 
    title: 'Data Structures & Algorithms', 
    progress: 72, 
    lessons: 48, 
    completed: 35, 
    color: 'from-violet-500 to-indigo-500', 
    icon: '🧮',
    recordingUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', // Mock recording
    lastTopic: 'Binary Search Trees'
  },
  { 
    title: 'Machine Learning Basics', 
    progress: 45, 
    lessons: 32, 
    completed: 14, 
    color: 'from-cyan-500 to-blue-500', 
    icon: '🤖',
    recordingUrl: 'https://www.w3schools.com/html/movie.mp4', // Mock recording
    lastTopic: 'Decision Trees'
  },
  { 
    title: 'Web Development (React)', 
    progress: 88, 
    lessons: 40, 
    completed: 35, 
    color: 'from-emerald-500 to-teal-500', 
    icon: '⚛️',
    recordingUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    lastTopic: 'Context API'
  },
  { 
    title: 'Database Management', 
    progress: 30, 
    lessons: 24, 
    completed: 7, 
    color: 'from-amber-500 to-orange-500', 
    icon: '🗄️',
    recordingUrl: 'https://www.w3schools.com/html/movie.mp4',
    lastTopic: 'SQL Joins'
  },
  { 
    title: 'Computer Networks', 
    progress: 60, 
    lessons: 36, 
    completed: 22, 
    color: 'from-pink-500 to-rose-500', 
    icon: '🌐',
    recordingUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    lastTopic: 'OSI Model'
  },
  { 
    title: 'Operating Systems', 
    progress: 15, 
    lessons: 28, 
    completed: 4, 
    color: 'from-purple-500 to-fuchsia-500', 
    icon: '💻',
    recordingUrl: 'https://www.w3schools.com/html/movie.mp4',
    lastTopic: 'Process Scheduling'
  },
];

const RecentRecordingModal = ({ course, onClose }) => {
  if (!course) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="card max-w-4xl w-full flex flex-col overflow-hidden border-[var(--border)] shadow-2xl relative">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center text-white shadow-lg`}>
              <Play className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h3 className="text-white font-bold">{course.title}</h3>
              <p className="text-xs text-[var(--text-muted)]">Class Recording • {course.lastTopic}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-[var(--text-muted)] hover:text-white transition-colors bg-[var(--hover-bg)] rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative aspect-video rounded-xl overflow-hidden bg-black group">
          <video 
            src={course.recordingUrl} 
            controls 
            autoPlay 
            className="w-full h-full"
          />
          {/* Custom Controls Overlay (Visual Only) */}
          <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Volume2 className="w-5 h-5 text-white cursor-pointer" />
              <div className="text-xs text-white">12:34 / 45:00</div>
            </div>
            <div className="flex items-center gap-4">
              <Settings className="w-5 h-5 text-white cursor-pointer" />
              <Maximize2 className="w-5 h-5 text-white cursor-pointer" />
            </div>
          </div>
        </div>
        
        <div className="mt-4 p-4 rounded-xl bg-[var(--accent-bg)] border border-[var(--accent-glow)]">
          <p className="text-sm text-[var(--accent-text)] flex items-center gap-2">
            <Zap className="w-4 h-4" /> Only admins and website holders can upload new recordings to this section.
          </p>
        </div>
      </div>
    </div>
  );
};

const recentActivity = [
  { action: 'Completed quiz on Binary Trees', time: '2 hours ago', icon: CheckCircle2, color: 'text-emerald-400' },
  { action: 'Joined Study Room: React Hooks', time: '4 hours ago', icon: BookOpen, color: 'text-blue-400' },
  { action: 'Earned badge: Algorithm Master', time: '1 day ago', icon: Award, color: 'text-amber-400' },
  { action: 'Uploaded notes: ML Chapter 5', time: '1 day ago', icon: TrendingUp, color: 'text-violet-400' },
  { action: 'Scored 95% on React Quiz', time: '2 days ago', icon: Target, color: 'text-pink-400' },
];

const quizScores = [
  { subject: 'DSA', score: 92, max: 100, color: 'bg-violet-500' },
  { subject: 'ML', score: 78, max: 100, color: 'bg-cyan-500' },
  { subject: 'React', score: 95, max: 100, color: 'bg-emerald-500' },
  { subject: 'DBMS', score: 65, max: 100, color: 'bg-amber-500' },
  { subject: 'CN', score: 82, max: 100, color: 'bg-pink-500' },
];

const achievements = [
  { name: 'First Quiz', emoji: '🎯', unlocked: true },
  { name: '7-Day Streak', emoji: '🔥', unlocked: true },
  { name: 'Quiz Master', emoji: '🧠', unlocked: true },
  { name: 'Top 10', emoji: '🏆', unlocked: true },
  { name: 'Night Owl', emoji: '🦉', unlocked: true },
  { name: 'Speed Demon', emoji: '⚡', unlocked: false },
  { name: 'Perfect Score', emoji: '💯', unlocked: false },
  { name: 'Social Learner', emoji: '🤝', unlocked: false },
];

export default function Dashboard() {
  const [activeRecording, setActiveRecording] = useState(null);

  return (
    <div className="min-h-screen pt-20 pb-10 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Banner */}
        <div className="card relative overflow-hidden mb-8">
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--accent)] to-transparent opacity-10" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--accent)] opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text)] mb-2">
                Welcome back, <span className="gradient-text">Suvodeep</span> 👋
              </h1>
              <p className="text-[var(--text-muted)]">You're on a <span className="text-amber-400 font-semibold">12-day streak!</span> Keep going, you're making great progress.</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 glass rounded-xl">
                <Flame className="w-5 h-5 text-orange-400" />
                <span className="text-[var(--text)] font-bold">12</span>
                <span className="text-[var(--text-muted)] text-sm">day streak</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 glass rounded-xl">
                <Zap className="w-5 h-5 text-amber-400" />
                <span className="text-[var(--text)] font-bold">2,450</span>
                <span className="text-[var(--text-muted)] text-sm">XP</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Courses Enrolled', value: '6', icon: BookOpen, color: 'from-violet-500 to-indigo-500' },
            { label: 'Hours Studied', value: '127', icon: Clock, color: 'from-cyan-500 to-blue-500' },
            { label: 'Quizzes Taken', value: '34', icon: BrainCircuit, color: 'from-emerald-500 to-teal-500' },
            { label: 'Global Rank', value: '#42', icon: Trophy, color: 'from-amber-500 to-orange-500' },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="card-hover">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-lg`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-[var(--text)]">{stat.value}</div>
                    <div className="text-xs text-[var(--text-muted)]">{stat.label}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Enrolled Courses */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="section-title">My Courses</h2>
              <a href="#" className="text-[var(--accent)] text-sm hover:underline flex items-center gap-1 transition-all">
                View All <ChevronRight className="w-4 h-4" />
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {courses.map((course) => (
                <div key={course.title} className="card-hover group">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="text-2xl">{course.icon}</div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-[var(--text)] truncate">{course.title}</h3>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5">{course.completed}/{course.lessons} lessons</p>
                    </div>
                    <button 
                      onClick={() => setActiveRecording(course)}
                      className="w-10 h-10 flex items-center justify-center bg-[var(--accent-bg)] text-[var(--accent)] rounded-xl hover:scale-110 active:scale-95 transition-all shadow-sm"
                      title="Play Class Recording"
                    >
                      <Play className="w-5 h-5 fill-current" />
                    </button>
                  </div>
                  <div className="w-full h-2 bg-[var(--hover-bg)] rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${course.color} rounded-full transition-all duration-1000`}
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                  <div className="flex justify-between mt-1">
                    <span className="text-[10px] text-[var(--accent-text)] font-medium">Last: {course.lastTopic}</span>
                    <span className="text-xs text-[var(--text-muted)]">{course.progress}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Quiz Scores */}
            <div>
              <h2 className="section-title text-xl">Performance</h2>
              <p className="section-subtitle text-sm">Recent quiz scores</p>
              <div className="card space-y-3">
                {quizScores.map((q) => (
                  <div key={q.subject} className="flex items-center gap-3">
                    <span className="text-xs font-medium text-[var(--text-secondary)] w-12">{q.subject}</span>
                    <div className="flex-1 h-1.5 bg-[var(--hover-bg)] rounded-full overflow-hidden">
                      <div className={`h-full ${q.color} rounded-full`} style={{ width: `${q.score}%` }} />
                    </div>
                    <span className="text-xs font-bold text-[var(--text)] w-8 text-right">{q.score}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div>
              <h2 className="section-title text-xl">Recent Activity</h2>
              <div className="card space-y-4">
                {recentActivity.map((a, i) => {
                  const Icon = a.icon;
                  return (
                    <div key={i} className="flex items-start gap-3">
                      <div className="p-1.5 rounded-lg bg-[var(--hover-bg)]">
                        <Icon className={`w-4 h-4 ${a.color} shrink-0`} />
                      </div>
                      <div>
                        <p className="text-sm text-[var(--text-secondary)] font-medium">{a.action}</p>
                        <p className="text-[10px] text-[var(--text-muted)] mt-0.5">{a.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Achievements */}
            <div>
              <h2 className="section-title text-xl">Achievements</h2>
              <div className="card">
                <div className="grid grid-cols-4 gap-2">
                  {achievements.map((a) => (
                    <div
                      key={a.name}
                      className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
                        a.unlocked
                          ? 'hover:bg-[var(--accent-bg)] cursor-pointer'
                          : 'opacity-30 grayscale'
                      }`}
                      title={a.name}
                    >
                      <span className="text-2xl">{a.emoji}</span>
                      <span className="text-[10px] text-[var(--text-muted)] text-center leading-tight">{a.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recording Player Modal */}
      <RecentRecordingModal 
        course={activeRecording} 
        onClose={() => setActiveRecording(null)} 
      />
    </div>
  );
}
