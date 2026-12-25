import { createContext, useCallback, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

const KEY = 'theme';
const system = window.matchMedia('(prefers-color-scheme: dark)');

/** The user's own choice, or null to follow the device. */
function saved(): Theme | null {
  try {
    const value = localStorage.getItem(KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null; // Storage can be blocked by the browser.
  }
}

function apply(): Theme {
  const theme = saved() ?? (system.matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = theme;
  return theme;
}

export const ThemeContext = createContext<Theme>('light');

export function useTheme(): { theme: Theme; toggle: () => void } {
  const [theme, setTheme] = useState(apply);
  useEffect(() => {
    const follow = () => setTheme(apply());
    system.addEventListener('change', follow);
    return () => system.removeEventListener('change', follow);
  }, []);
  const toggle = useCallback(() => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Without storage the choice lasts until the page is closed.
    }
    document.documentElement.dataset.theme = next;
    setTheme(next);
  }, []);
  return { theme, toggle };
}
