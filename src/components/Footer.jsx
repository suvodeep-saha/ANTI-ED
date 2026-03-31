import { Heart, GraduationCap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="glass border-t border-primary-500/10 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold">
                <span className="gradient-text">Edu</span>
                <span className="text-white">Verse</span>
              </span>
            </div>
            <p className="text-surface-200/50 text-sm max-w-md">
              Revolutionizing education with AI-powered quizzes, interactive study rooms, and gamified learning experiences. Join thousands of students on their learning journey.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Platform</h4>
            <ul className="space-y-2 text-sm text-surface-200/50">
              <li><a href="#" className="hover:text-primary-400 transition-colors">AI Quiz Generator</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Study Rooms</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Leaderboard</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Analytics</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Company</h4>
            <ul className="space-y-2 text-sm text-surface-200/50">
              <li><a href="#" className="hover:text-primary-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Terms</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-500/10 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-surface-200/40 text-sm">
            © 2026 EduVerse. All rights reserved.
          </p>
          <p className="text-surface-200/40 text-sm flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-accent-500 fill-accent-500" /> for learners everywhere
          </p>
        </div>
      </div>
    </footer>
  );
}
