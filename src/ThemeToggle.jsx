import { useEffect, useState } from 'react';

const themeKey = 'golden-drill.theme';
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
const root = document.documentElement;

function isDark() {
  return root.dataset.theme ? root.dataset.theme === 'dark' : systemTheme.matches;
}

export default function ThemeToggle() {
  const [dark, setDark] = useState(isDark);

  useEffect(() => {
    function syncTheme() {
      try {
        const theme = localStorage.getItem(themeKey);
        if (theme === 'light' || theme === 'dark') root.dataset.theme = theme;
        else delete root.dataset.theme;
      } catch {
        // Keep the theme selected for this page.
      }
      setDark(isDark());
    }

    function syncStorage(event) {
      if (event.key === themeKey || event.key === null) syncTheme();
    }

    function syncSystem() {
      setDark(isDark());
    }

    window.addEventListener('storage', syncStorage);
    window.addEventListener('pageshow', syncTheme);
    systemTheme.addEventListener('change', syncSystem);
    return () => {
      window.removeEventListener('storage', syncStorage);
      window.removeEventListener('pageshow', syncTheme);
      systemTheme.removeEventListener('change', syncSystem);
    };
  }, []);

  function toggle() {
    const theme = isDark() ? 'light' : 'dark';
    root.dataset.theme = theme;
    setDark(theme === 'dark');
    try {
      localStorage.setItem(themeKey, theme);
    } catch {
      // The selected theme still applies to this page.
    }
  }

  return (
    <button className="theme-toggle" type="button" aria-label="Тёмная тема" aria-pressed={dark} onClick={toggle}>
      <span className="theme-toggle__symbol" aria-hidden="true">☀</span>
      <span className="theme-toggle__symbol" aria-hidden="true">☾</span>
    </button>
  );
}
