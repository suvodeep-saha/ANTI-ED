import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

const colorThemes = {
  indigo: { label: 'Indigo', hex: '#6366f1', hue: '239' },
  blue: { label: 'Ocean Blue', hex: '#3b82f6', hue: '217' },
  emerald: { label: 'Emerald', hex: '#10b981', hue: '160' },
  rose: { label: 'Rose', hex: '#f43f5e', hue: '347' },
  amber: { label: 'Amber', hex: '#f59e0b', hue: '38' },
  violet: { label: 'Violet', hex: '#8b5cf6', hue: '258' },
  cyan: { label: 'Cyan', hex: '#06b6d4', hue: '192' },
  pink: { label: 'Hot Pink', hex: '#ec4899', hue: '330' },
};

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('eduverse-dark');
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [accentColor, setAccentColor] = useState(() => {
    return localStorage.getItem('eduverse-accent') || 'indigo';
  });

  useEffect(() => {
    localStorage.setItem('eduverse-dark', JSON.stringify(darkMode));
    document.documentElement.setAttribute('data-mode', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('eduverse-accent', accentColor);
    const theme = colorThemes[accentColor];
    if (theme) {
      document.documentElement.style.setProperty('--accent-hue', theme.hue);
      document.documentElement.style.setProperty('--accent-hex', theme.hex);
    }
  }, [accentColor]);

  const toggleDarkMode = () => setDarkMode((d) => !d);

  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode, accentColor, setAccentColor, colorThemes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
