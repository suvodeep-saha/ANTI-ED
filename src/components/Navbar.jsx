import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import {
  LayoutDashboard, BookOpen, BrainCircuit, Trophy, Upload, BarChart3,
  Menu, X, Sparkles, GraduationCap, Sun, Moon, Palette, ChevronDown,
  User, Settings, LogOut, Heart, HelpCircle
} from 'lucide-react';

const navLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/study-room', label: 'Study Room', icon: BookOpen },
  { to: '/quiz', label: 'AI Quiz', icon: BrainCircuit },
  { to: '/ai-assistant', label: 'AI Assistant', icon: Sparkles },
  { to: '/gamified', label: 'Leaderboard', icon: Trophy },
  { to: '/upload', label: 'Upload', icon: Upload },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
];


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [colorOpen, setColorOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const location = useLocation();
  const { darkMode, toggleDarkMode, accentColor, setAccentColor, colorThemes } = useTheme();
  
  const colorRef = useRef(null);
  const accountRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (colorRef.current && !colorRef.current.contains(e.target)) setColorOpen(false);
      if (accountRef.current && !accountRef.current.contains(e.target)) setAccountOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-[var(--accent)] rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">
              <span className="gradient-text">Edu</span>
              <span className="text-[var(--text)]">Verse</span>
            </span>
            <Sparkles className="w-4 h-4 text-[var(--accent)] animate-pulse" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? 'bg-[var(--accent-bg)] text-[var(--accent)] shadow-inner'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--hover-bg)]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right Controls */}
          <div className="hidden md:flex items-center gap-2">
            {/* Color Picker Dropdown */}
            <div className="relative" ref={colorRef}>
              <button
                onClick={() => { setColorOpen(!colorOpen); setAccountOpen(false); }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--hover-bg)] transition-all"
                title="Theme Colors"
              >
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: colorThemes[accentColor].hex }} />
                <ChevronDown className={`w-3 h-3 transition-transform ${colorOpen ? 'rotate-180' : ''}`} />
              </button>
              {colorOpen && (
                <div className="absolute right-0 mt-2 w-48 glass rounded-xl p-2 shadow-xl border border-[var(--border)] animate-slide-up">
                  <div className="px-2 py-1.5 text-[10px] font-semibold text-[var(--text-muted)] uppercase tracking-wider flex items-center gap-1.5">
                    <Palette className="w-3 h-3" /> Theme Color
                  </div>
                  {Object.entries(colorThemes).map(([key, theme]) => (
                    <button
                      key={key}
                      onClick={() => { setAccentColor(key); setColorOpen(false); }}
                      className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-all ${
                        accentColor === key ? 'bg-[var(--accent-bg)] text-[var(--text)]' : 'text-[var(--text-muted)] hover:bg-[var(--hover-bg)] hover:text-[var(--text)]'
                      }`}
                    >
                      <div className="w-4 h-4 rounded-full shadow-sm ring-2 ring-offset-1 ring-offset-transparent" style={{ backgroundColor: theme.hex, ringColor: accentColor === key ? theme.hex : 'transparent' }} />
                      <span>{theme.label}</span>
                      {accentColor === key && <span className="ml-auto text-[var(--accent)] text-xs">✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Dark/Light Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2.5 rounded-xl text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--hover-bg)] transition-all"
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Avatar / Account Dropdown */}
            <div className="relative" ref={accountRef}>
              <button 
                onClick={() => { setAccountOpen(!accountOpen); setColorOpen(false); }}
                className="w-9 h-9 rounded-full bg-[var(--accent)] flex items-center justify-center text-white font-bold text-sm shadow-lg hover:scale-110 active:scale-95 transition-transform"
              >
                S
              </button>
              {accountOpen && (
                <div className="absolute right-0 mt-2 w-56 glass rounded-2xl p-2 shadow-2xl border border-[var(--border)] animate-slide-up">
                  <div className="px-3 py-3 border-b border-[var(--border)] mb-2">
                    <p className="text-sm font-bold text-[var(--text)]">Suvodeep</p>
                    <p className="text-[10px] text-[var(--text-muted)]">Premium Learner • Level 22</p>
                  </div>
                  <div className="space-y-1">
                    <Link 
                      to="/profile"
                      onClick={() => setAccountOpen(false)}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-[var(--text-secondary)] hover:bg-[var(--hover-bg)] hover:text-[var(--text)] transition-all"
                    >
                      <User className="w-4 h-4 text-[var(--accent)]" />
                      <span>My Profile</span>
                    </Link>
                    <Link 
                      to="/settings"
                      onClick={() => setAccountOpen(false)}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-[var(--text-secondary)] hover:bg-[var(--hover-bg)] hover:text-[var(--text)] transition-all"
                    >
                      <Settings className="w-4 h-4 text-[var(--accent)]" />
                      <span>Settings</span>
                    </Link>
                    <Link 
                      to="/wishlist"
                      onClick={() => setAccountOpen(false)}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-[var(--text-secondary)] hover:bg-[var(--hover-bg)] hover:text-[var(--text)] transition-all"
                    >
                      <Heart className="w-4 h-4 text-[var(--accent)]" />
                      <span>Wishlist</span>
                    </Link>
                    <Link 
                      to="/help"
                      onClick={() => setAccountOpen(false)}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-[var(--text-secondary)] hover:bg-[var(--hover-bg)] hover:text-[var(--text)] transition-all border-t border-[var(--border)] mt-2 pt-2"
                    >
                      <HelpCircle className="w-4 h-4 text-[var(--text-muted)]" />
                      <span>Help Center</span>
                    </Link>
                    <Link 
                      to="/"
                      onClick={() => setAccountOpen(false)}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-red-400 hover:bg-red-500/10 transition-all font-semibold"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Logout</span>
                    </Link>
                  </div>

                </div>
              )}
            </div>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <button onClick={toggleDarkMode} className="p-2 text-[var(--text-muted)] hover:text-[var(--text)]">
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button className="p-2 text-[var(--text-muted)] hover:text-[var(--text)]" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass border-t border-[var(--border)] animate-slide-up">
          <div className="px-4 py-3 space-y-1">
            {/* Color options in mobile */}
            <div className="flex items-center gap-2 px-4 py-2 mb-2">
              <Palette className="w-4 h-4 text-[var(--text-muted)]" />
              <span className="text-xs text-[var(--text-muted)]">Theme:</span>
              <div className="flex gap-1.5 flex-wrap">
                {Object.entries(colorThemes).map(([key, theme]) => (
                  <button
                    key={key}
                    onClick={() => setAccentColor(key)}
                    className={`w-5 h-5 rounded-full transition-transform ${accentColor === key ? 'scale-125 ring-2 ring-white/50' : 'hover:scale-110'}`}
                    style={{ backgroundColor: theme.hex }}
                    title={theme.label}
                  />
                ))}
              </div>
            </div>
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-[var(--accent-bg)] text-[var(--accent)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--hover-bg)]'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}

