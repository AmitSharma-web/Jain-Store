import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme();
  const dark = theme === 'dark';
  return (
    <button
      type="button"
      className={`theme-toggle ${className}`}
      onClick={toggleTheme}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={dark ? 'Light mode' : 'Dark mode'}
    >
      <span className={`theme-toggle__track ${dark ? 'is-dark' : ''}`}>
        <span className="theme-toggle__thumb">
          {dark ? <Moon size={12} strokeWidth={2} /> : <Sun size={12} strokeWidth={2} />}
        </span>
      </span>
    </button>
  );
}
