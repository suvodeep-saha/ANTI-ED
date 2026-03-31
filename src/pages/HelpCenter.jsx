import { Search, HelpCircle, MessageCircle, FileText, Play, ChevronRight, Mail, Phone, ExternalLink } from 'lucide-react';

export default function HelpCenter() {
  const faqs = [
    { q: 'How do I generate a quiz?', a: 'Go to the AI Quiz page, click "Generate Quiz", and our AI will create questions based on your level and recent study activity.' },
    { q: 'Can I study offline?', a: 'Currently EduVerse requires an internet connection for real-time collaboration and AI features, but you can download PDFs for offline viewing.' },
    { q: 'Is there a mobile app?', a: 'We are currently in beta for Android and iOS. You can join the waiting list in your profile settings.' },
    { q: 'How is XP calculated?', a: 'You earn XP by completing lessons, taking quizzes, and participating in study rooms. Consistent daily streaks multiply your earnings.' }
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">How can we help?</h1>
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-muted)]" />
            <input 
              type="text" 
              placeholder="Search for tutorials, guides, or questions..." 
              className="input-field pl-12 pr-4 h-14 text-lg shadow-xl"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="card-hover text-center space-y-3">
             <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center mx-auto">
               <FileText className="w-6 h-6 text-blue-400" />
             </div>
             <h3 className="font-bold text-white">Documentation</h3>
             <p className="text-xs text-[var(--text-muted)] leading-relaxed">Detailed guides on all platform features and workflows.</p>
             <button className="text-[var(--accent)] text-xs font-bold flex items-center gap-1 mx-auto hover:underline">
               Learn More <ExternalLink className="w-3 h-3" />
             </button>
          </div>
          <div className="card-hover text-center space-y-3">
             <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center mx-auto">
               <Play className="w-6 h-6 text-emerald-400" />
             </div>
             <h3 className="font-bold text-white">Video Tutorials</h3>
             <p className="text-xs text-[var(--text-muted)] leading-relaxed">Watch step-by-step videos on how to maximize your learning.</p>
             <button className="text-[var(--accent)] text-xs font-bold flex items-center gap-1 mx-auto hover:underline">
               Watch Now <ExternalLink className="w-3 h-3" />
             </button>
          </div>
          <div className="card-hover text-center space-y-3">
             <div className="w-12 h-12 bg-violet-500/10 rounded-2xl flex items-center justify-center mx-auto">
               <MessageCircle className="w-6 h-6 text-violet-400" />
             </div>
             <h3 className="font-bold text-white">Community</h3>
             <p className="text-xs text-[var(--text-muted)] leading-relaxed">Join 50k+ students and mentors in our Discord server.</p>
             <button className="text-[var(--accent)] text-xs font-bold flex items-center gap-1 mx-auto hover:underline">
               Join Server <ExternalLink className="w-3 h-3" />
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="section-title text-xl">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <div key={i} className="card p-5 group cursor-pointer hover:border-[var(--accent)] transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-white group-hover:text-[var(--accent)] transition-colors">{faq.q}</h3>
                    <HelpCircle className="w-5 h-5 text-[var(--text-muted)]" />
                  </div>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="section-title text-xl">Contact Support</h2>
            <div className="card space-y-6">
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-[var(--accent)] mt-1" />
                <div>
                  <h4 className="font-bold text-white text-sm">Email Support</h4>
                  <p className="text-xs text-[var(--text-muted)] mb-2">Typically replies in 24h</p>
                  <a href="mailto:support@eduverse.ai" className="text-sm font-semibold text-[var(--accent)] hover:underline">support@eduverse.ai</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-emerald-400 mt-1" />
                <div>
                  <h4 className="font-bold text-white text-sm">Live Chat</h4>
                  <p className="text-xs text-[var(--text-muted)] mb-2">Available Mon-Fri, 9am-6pm</p>
                  <button className="btn-primary py-2 px-4 text-xs">Start Chat</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
