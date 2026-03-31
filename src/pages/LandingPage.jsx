import { Link } from 'react-router-dom';
import {
  BrainCircuit,
  Users,
  Gamepad2,
  Upload,
  BarChart3,
  Sparkles,
  ArrowRight,
  Star,
  Zap,
  Shield,
  Globe,
  ChevronRight,
  GraduationCap,
  BookOpen,
  Trophy,
} from 'lucide-react';

const features = [
  {
    icon: BrainCircuit,
    title: 'AI Quiz Generator',
    desc: 'Generate intelligent quizzes from your study material using advanced AI. Get instant feedback and explanations.',
    color: 'from-violet-500 to-indigo-500',
    shadow: 'shadow-violet-500/20',
  },
  {
    icon: Users,
    title: 'Live Study Rooms',
    desc: 'Collaborate with peers in real-time study rooms with shared notes, chat, and PDF viewing capabilities.',
    color: 'from-cyan-500 to-blue-500',
    shadow: 'shadow-cyan-500/20',
  },
  {
    icon: Gamepad2,
    title: 'Gamified Learning',
    desc: 'Earn XP, unlock badges, climb leaderboards, and compete with friends to make learning addictive.',
    color: 'from-amber-500 to-orange-500',
    shadow: 'shadow-amber-500/20',
  },
  {
    icon: Upload,
    title: 'Smart PDF Upload',
    desc: 'Upload your study materials and let our AI extract key concepts, summaries, and quiz questions.',
    color: 'from-emerald-500 to-teal-500',
    shadow: 'shadow-emerald-500/20',
  },
  {
    icon: BarChart3,
    title: 'Deep Analytics',
    desc: 'Track your progress with detailed analytics. Identify strengths and areas that need improvement.',
    color: 'from-pink-500 to-rose-500',
    shadow: 'shadow-pink-500/20',
  },
  {
    icon: Shield,
    title: 'AR Learning (Coming Soon)',
    desc: 'Experience immersive augmented reality lessons that bring complex topics to life.',
    color: 'from-purple-500 to-fuchsia-500',
    shadow: 'shadow-purple-500/20',
  },
];

const stats = [
  { value: '50K+', label: 'Active Students' },
  { value: '10K+', label: 'Quizzes Generated' },
  { value: '500+', label: 'Study Rooms' },
  { value: '98%', label: 'Satisfaction' },
];

const testimonials = [
  {
    name: 'Gaurab Kairi',
    role: 'Computer Science, IIT Delhi',
    text: 'EduVerse completely changed how I study. The AI quizzes are incredibly smart and the study rooms helped me ace my exams!',
    avatar: 'PS',
    color: 'from-violet-500 to-indigo-500',
  },
  {
    name: 'Indranil Das',
    role: 'Engineering, NIT Amhedabad',
    text: 'The gamified learning system keeps me motivated. I\'ve been on a 45-day streak and my grades improved by 30%!',
    avatar: 'AP',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    name: 'Priti Ray',
    role: 'Medical Student, AIIMS',
    text: 'Upload any PDF and get instant quizzes — it\'s like magic! Best study tool I\'ve ever used.',
    avatar: 'SR',
    color: 'from-pink-500 to-rose-500',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-500/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-3xl" />
        </div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8 animate-slide-up">
            <Sparkles className="w-4 h-4 text-primary-400" />
            <span className="text-sm text-primary-300 font-medium">AI-Powered Learning Platform</span>
            <ChevronRight className="w-4 h-4 text-primary-400" />
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Learn Smarter with{' '}
            <span className="gradient-text">AI-Powered</span>{' '}
            Education
          </h1>

          <p className="text-lg sm:text-xl text-surface-200/60 max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Transform your study experience with intelligent quizzes, collaborative study rooms, gamified progress tracking, and deep analytics — all powered by cutting-edge AI.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <Link to="/dashboard" className="btn-primary text-lg px-8 py-4 flex items-center gap-2 group">
              Get Started Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/study-room" className="btn-secondary text-lg px-8 py-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Explore Study Rooms
            </Link>
          </div>

          {/* Stats Bar */}
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 animate-fade-in" style={{ animationDelay: '0.5s' }}>
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold gradient-text">{stat.value}</div>
                <div className="text-sm text-surface-200/50 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-4">
              <Zap className="w-4 h-4 text-amber-400" />
              <span className="text-sm text-amber-300 font-medium">Powerful Features</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Everything You Need to{' '}
              <span className="gradient-text">Excel</span>
            </h2>
            <p className="text-surface-200/50 max-w-xl mx-auto">
              Our platform combines the best tools for modern learning into one seamless experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="card-hover group cursor-pointer"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 shadow-lg ${feature.shadow} group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-surface-200/50 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 relative">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent-500/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-4">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="text-sm text-amber-300 font-medium">Student Stories</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Loved by <span className="gradient-text">Students</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="card-hover">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-surface-200/70 text-sm mb-6 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 bg-gradient-to-br ${t.color} rounded-full flex items-center justify-center text-white font-bold text-sm`}>
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{t.name}</div>
                    <div className="text-surface-200/40 text-xs">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="card p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 to-accent-500/10" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl" />
            <div className="relative z-10">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary-500/30">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to Transform Your Learning?
              </h2>
              <p className="text-surface-200/50 mb-8 max-w-lg mx-auto">
                Join thousands of students who are already learning smarter, not harder.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/dashboard" className="btn-primary text-lg px-8 py-4 flex items-center gap-2 group">
                  Start Learning Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/quiz" className="btn-secondary text-lg px-8 py-4 flex items-center gap-2">
                  <BrainCircuit className="w-5 h-5" />
                  Try AI Quiz
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
