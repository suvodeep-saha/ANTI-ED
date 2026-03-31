import { Trophy, Star, Zap, Target, Crown, Medal, Shield, Flame, Lock, ChevronRight, Award, Swords } from 'lucide-react';

const leaderboard = [
  { rank: 1, name: 'Suvodeep', xp: 12450, level: 28, avatar: 'PS', color: 'from-amber-400 to-yellow-500' },
  { rank: 2, name: 'Arghya Das', xp: 11200, level: 26, avatar: 'AP', color: 'from-slate-300 to-slate-400' },
  { rank: 3, name: 'Arjun P.', xp: 10800, level: 25, avatar: 'SR', color: 'from-amber-600 to-amber-700' },
  { rank: 4, name: 'Suvodeep', xp: 9450, level: 22, avatar: 'SU', color: 'from-primary-500 to-accent-500', isYou: true },
  { rank: 5, name: 'Rahul M.', xp: 8900, level: 21, avatar: 'RM', color: 'from-cyan-500 to-blue-500' },
  { rank: 6, name: 'Suvodeep p.', xp: 8200, level: 19, avatar: 'AK', color: 'from-emerald-500 to-teal-500' },
  { rank: 7, name: 'Soumi S.', xp: 7600, level: 18, avatar: 'VS', color: 'from-pink-500 to-rose-500' },
];

const badges = [
  { name: 'First Steps', emoji: '🎯', desc: 'Complete your first quiz', unlocked: true },
  { name: 'Streak Star', emoji: '🔥', desc: '7-day streak', unlocked: true },
  { name: 'Quiz Master', emoji: '🧠', desc: 'Score 100% on 5 quizzes', unlocked: true },
  { name: 'Top 10', emoji: '🏆', desc: 'Reach top 10 leaderboard', unlocked: true },
  { name: 'Night Owl', emoji: '🦉', desc: 'Study past midnight', unlocked: true },
  { name: 'Speed Demon', emoji: '⚡', desc: 'Complete quiz in under 1 min', unlocked: true },
  { name: 'Social Learner', emoji: '🤝', desc: 'Join 10 study rooms', unlocked: false },
  { name: 'Perfect Week', emoji: '💎', desc: 'Study every day for a week', unlocked: false },
  { name: 'Bookworm', emoji: '📚', desc: 'Upload 20 PDFs', unlocked: false },
  { name: 'Champion', emoji: '👑', desc: 'Reach #1 on leaderboard', unlocked: false },
  { name: 'Marathon', emoji: '🏃', desc: '30-day streak', unlocked: false },
  { name: 'Legend', emoji: '🌟', desc: 'Reach Level 50', unlocked: false },
];

export default function GamifiedLearning() {
  const userXP = 9450;
  const userLevel = 22;
  const xpForNext = 10000;
  const xpProgress = ((userXP % 500) / 500) * 100;

  return (
    <div className="min-h-screen pt-20 pb-10 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="card relative overflow-hidden mb-8">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-600/10 to-primary-600/10" />
          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              {/* Level Ring */}
              <div className="relative w-20 h-20">
                <svg className="w-20 h-20 -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(99,102,241,0.1)" strokeWidth="6" />
                  <circle cx="50" cy="50" r="42" fill="none" stroke="url(#xpGrad)" strokeWidth="6" strokeLinecap="round" strokeDasharray={`${xpProgress * 2.64} 264`} />
                </svg>
                <svg width="0" height="0"><defs><linearGradient id="xpGrad" x1="0%" y1="0%" x2="100%"><stop offset="0%" stopColor="#f59e0b" /><stop offset="100%" stopColor="#6366f1" /></linearGradient></defs></svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <Crown className="w-4 h-4 text-amber-400" />
                  <span className="text-lg font-bold text-white">{userLevel}</span>
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white mb-1">Level {userLevel} — Scholar</h1>
                <p className="text-surface-200/50 text-sm">{userXP.toLocaleString()} / {xpForNext.toLocaleString()} XP to next level</p>
                <div className="w-48 h-2 bg-surface-800 rounded-full overflow-hidden mt-2">
                  <div className="h-full bg-gradient-to-r from-amber-500 to-primary-500 rounded-full" style={{ width: `${xpProgress}%` }} />
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="card p-3 text-center"><Flame className="w-5 h-5 text-orange-400 mx-auto mb-1" /><div className="text-lg font-bold text-white">12</div><div className="text-[10px] text-surface-200/40">Streak</div></div>
              <div className="card p-3 text-center"><Zap className="w-5 h-5 text-amber-400 mx-auto mb-1" /><div className="text-lg font-bold text-white">9.4K</div><div className="text-[10px] text-surface-200/40">Total XP</div></div>
              <div className="card p-3 text-center"><Trophy className="w-5 h-5 text-primary-400 mx-auto mb-1" /><div className="text-lg font-bold text-white">#4</div><div className="text-[10px] text-surface-200/40">Rank</div></div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Leaderboard */}
          <div className="lg:col-span-2">
            <h2 className="section-title flex items-center gap-2"><Trophy className="w-5 h-5 text-amber-400" />Leaderboard</h2>
            <p className="section-subtitle text-sm">Top performers this week</p>
            <div className="card overflow-hidden">
              <div className="space-y-1">
                {leaderboard.map((u) => (
                  <div key={u.rank} className={`flex items-center gap-4 p-3 rounded-xl transition-all ${u.isYou ? 'bg-primary-600/10 border border-primary-500/20' : 'hover:bg-surface-700/30'}`}>
                    <div className="w-8 text-center">
                      {u.rank <= 3 ? (
                        <span className="text-xl">{u.rank === 1 ? '🥇' : u.rank === 2 ? '🥈' : '🥉'}</span>
                      ) : (
                        <span className="text-surface-200/40 font-bold">#{u.rank}</span>
                      )}
                    </div>
                    <div className={`w-10 h-10 bg-gradient-to-br ${u.color} rounded-xl flex items-center justify-center text-white font-bold text-sm`}>{u.avatar}</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-white flex items-center gap-2">{u.name} {u.isYou && <span className="badge-primary text-[10px]">You</span>}</div>
                      <div className="text-xs text-surface-200/40">Level {u.level}</div>
                    </div>
                    <div className="text-right"><div className="text-sm font-bold text-amber-400">{u.xp.toLocaleString()}</div><div className="text-[10px] text-surface-200/40">XP</div></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="space-y-6">
            {/* Daily Challenge */}
            <div>
              <h2 className="section-title flex items-center gap-2"><Target className="w-5 h-5 text-pink-400" />Daily Challenge</h2>
              <p className="section-subtitle text-sm">Complete for bonus XP</p>
              <div className="card relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-pink-600/10 to-violet-600/10" />
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-3"><Swords className="w-5 h-5 text-pink-400" /><span className="badge-pink text-[10px]">+500 XP</span></div>
                  <h3 className="text-white font-semibold mb-1">Algorithm Sprint</h3>
                  <p className="text-sm text-surface-200/50 mb-4">Complete 5 DSA questions in under 5 minutes</p>
                  <div className="flex items-center justify-between mb-2"><span className="text-xs text-surface-200/40">Progress</span><span className="text-xs text-surface-200/40">3/5</span></div>
                  <div className="w-full h-2 bg-surface-800 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-r from-pink-500 to-violet-500 rounded-full" style={{ width: '60%' }} /></div>
                  <button className="btn-primary w-full mt-4 text-sm py-2">Continue Challenge</button>
                </div>
              </div>
            </div>

            {/* Badges */}
            <div>
              <h2 className="section-title flex items-center gap-2"><Award className="w-5 h-5 text-amber-400" />Badges</h2>
              <p className="section-subtitle text-sm">{badges.filter(b => b.unlocked).length}/{badges.length} unlocked</p>
              <div className="card">
                <div className="grid grid-cols-3 gap-3">
                  {badges.map((b) => (
                    <div key={b.name} className={`flex flex-col items-center gap-1 p-3 rounded-xl cursor-pointer group relative ${b.unlocked ? 'hover:bg-primary-600/10' : 'opacity-30 grayscale'}`} title={b.desc}>
                      <span className="text-2xl group-hover:scale-110 transition-transform">{b.emoji}</span>
                      <span className="text-[10px] text-surface-200/50 text-center leading-tight">{b.name}</span>
                      {!b.unlocked && <Lock className="w-3 h-3 text-surface-200/30 absolute top-1 right-1" />}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
