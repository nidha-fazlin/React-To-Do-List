import React from 'react';
import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, toggleTheme }) => {
  return (
    <button
      onClick={toggleTheme}
      className="btn-icon"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
      style={{
        padding: '0.75rem',
        borderRadius: 'var(--border-radius-full)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        cursor: 'pointer',
        boxShadow: 'var(--card-shadow)',
        backdropFilter: 'var(--glass-blur)'
      }}
    >
      {theme === 'light' ? (
        <Moon size={20} style={{ color: 'var(--text-primary)', transition: 'transform 0.5s ease' }} />
      ) : (
        <Sun size={20} style={{ color: 'var(--text-primary)', transition: 'transform 0.5s ease' }} />
      )}
    </button>
  );
};
