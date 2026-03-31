import { User, Mail, GraduationCap, Award, BookOpen, Clock, Calendar, CheckCircle2, TrendingUp, MapPin } from 'lucide-react';

export default function Profile() {
  const user = {
    name: 'Suvodeep',
    email: 'suvodeep@eduTech.ai',
    level: 22,
    xp: 2450,
    joinDate: 'Jan 2024',
    location: 'India',
    badges: [
      { emoji: '🎯', name: 'Quiz Master' },
      { emoji: '🔥', name: '7-Day Streak' },
      { emoji: '🚀', name: 'Early Bird' },
      { emoji: '🎓', name: 'Certified' }
    ]
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="card-hover mb-8 overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-[var(--accent)] to-[var(--gradient-text-to)] opacity-20 -mx-6 -mt-6 mb-12 relative">
             <div className="absolute -bottom-10 left-6">
                <div className="w-24 h-24 rounded-2xl bg-[var(--accent)] border-4 border-[var(--bg-surface)] flex items-center justify-center text-white text-4xl font-bold shadow-xl">
                  S
                </div>
             </div>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white flex items-center gap-2">
                {user.name} <CheckCircle2 className="w-6 h-6 text-blue-400" />
              </h1>
              <p className="text-[var(--text-muted)] flex items-center gap-2 mt-1">
                <Mail className="w-4 h-4" /> {user.email}
              </p>
              <div className="flex gap-4 mt-4">
                <div className="flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
                  <MapPin className="w-4 h-4" /> {user.location}
                </div>
                <div className="flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
                  <Calendar className="w-4 h-4" /> Joined {user.joinDate}
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="px-4 py-2 glass rounded-xl border-emerald-500/20">
                <span className="text-xs text-[var(--text-muted)] block">Current Level</span>
                <span className="text-xl font-bold text-white flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-400" /> {user.level}
                </span>
              </div>
              <div className="px-4 py-2 glass rounded-xl border-blue-500/20">
                <span className="text-xs text-[var(--text-muted)] block">Total XP</span>
                <span className="text-xl font-bold text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[var(--accent)]" /> {user.xp}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <h2 className="section-title">Achievements</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {user.badges.map((badge) => (
                <div key={badge.name} className="card flex flex-col items-center gap-2 hover:bg-[var(--accent-bg)] transition-colors">
                  <span className="text-3xl">{badge.emoji}</span>
                  <span className="text-xs text-center font-medium text-white">{badge.name}</span>
                </div>
              ))}
            </div>

            <h2 className="section-title pt-4">Recent Progress</h2>
            <div className="card space-y-4">
              {[
                { title: 'Data Structures', progress: 72, icon: '🧮' },
                { title: 'Machine Learning', progress: 45, icon: '🤖' },
                { title: 'React.js Mastery', progress: 88, icon: '⚛️' }
              ].map(course => (
                <div key={course.title}>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-sm font-medium text-white flex items-center gap-2">
                       {course.icon} {course.title}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">{course.progress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[var(--hover-bg)] rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--accent)]" style={{ width: `${course.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="section-title">Quick Stats</h2>
            <div className="card space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <div className="text-lg font-bold text-white">12</div>
                  <p className="text-xs text-[var(--text-muted)]">Courses Taken</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <div className="text-lg font-bold text-white">45</div>
                  <p className="text-xs text-[var(--text-muted)]">Quizzes Passed</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <div className="text-lg font-bold text-white">128h</div>
                  <p className="text-xs text-[var(--text-muted)]">Learning Time</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
