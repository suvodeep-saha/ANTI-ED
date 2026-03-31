import { User, Bell, Shield, Palette, Globe, Mail, LogOut, ChevronRight, Speaker, Monitor } from 'lucide-react';

export default function Settings() {
  const sections = [
    {
      title: 'Account Settings',
      icon: User,
      items: [
        { label: 'Edit Profile', sub: 'Change your name, bio and avatar', icon: User },
        { label: 'Email Address', sub: 'suvodeep@eduverse.ai', icon: Mail },
      ]
    },
    {
      title: 'Preferences',
      icon: Palette,
      items: [
        { label: 'Appearance', sub: 'Dark mode & Theme color', icon: Monitor },
        { label: 'Notifications', sub: 'Manage alerts & frequency', icon: Bell },
        { label: 'Language', sub: 'English (US)', icon: Globe },
      ]
    },
    {
      title: 'Security',
      icon: Shield,
      items: [
        { label: 'Password', sub: 'Last changed 2 months ago', icon: Shield },
        { label: 'Two-Factor Auth', sub: 'Disabled', icon: Speaker },
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-[var(--text-muted)] mb-8">Manage your account settings and preferences.</p>

        <div className="space-y-8">
          {sections.map(section => (
            <div key={section.title}>
              <h2 className="text-sm font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-4 flex items-center gap-2">
                <section.icon className="w-4 h-4" /> {section.title}
              </h2>
              <div className="card divide-y divide-[var(--border)] p-0 overflow-hidden">
                {section.items.map(item => (
                  <button key={item.label} className="w-full flex items-center gap-4 px-6 py-4 hover:bg-[var(--hover-bg)] transition-colors text-left group">
                    <div className="w-10 h-10 rounded-xl bg-[var(--accent-bg)] flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-[var(--accent)]" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-white group-hover:text-[var(--accent)] transition-colors">{item.label}</p>
                      <p className="text-xs text-[var(--text-muted)]">{item.sub}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[var(--text-muted)]" />
                  </button>
                ))}
              </div>
            </div>
          ))}

          <div className="pt-4">
            <button className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-2xl border border-red-500/20 bg-red-500/5 text-red-500 font-semibold hover:bg-red-500/10 transition-colors">
              <LogOut className="w-5 h-5" /> Logout from Session
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
