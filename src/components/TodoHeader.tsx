import React from 'react';
import { Sun, Moon, CheckSquare } from 'lucide-react';

interface TodoHeaderProps {
  completedCount: number;
  totalCount: number;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const TodoHeader: React.FC<TodoHeaderProps> = ({
  completedCount,
  totalCount,
  theme,
  toggleTheme,
}) => {
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  
  // SVG progress ring calculation
  const radius = 22;
  const stroke = 4;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <header 
      className="glass-card" 
      style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '1.5rem',
        padding: '1.5rem',
      }}
    >
      {/* Title & Icon */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div 
          style={{ 
            backgroundColor: 'var(--primary)', 
            color: 'white', 
            padding: '10px', 
            borderRadius: '12px',
            boxShadow: '0 4px 14px var(--primary-glow)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <CheckSquare size={24} />
        </div>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 700, lineHeight: 1.1 }}>TodoFlow</h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0 }}>
            Gérez vos tâches avec fluidité
          </p>
        </div>
      </div>

      {/* Right controls: Progress & Theme Toggle */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
        {/* Progress circular indicator */}
        {totalCount > 0 && (
          <div 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.75rem',
              borderRight: '1px solid var(--border-glass)',
              paddingRight: '1.25rem',
            }}
          >
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '1.1rem', fontWeight: 700, display: 'block', lineHeight: 1 }}>
                {percentage}%
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                {completedCount}/{totalCount} terminées
              </span>
            </div>

            <div className="progress-ring-container">
              <svg height={radius * 2} width={radius * 2}>
                {/* Background circle */}
                <circle
                  stroke="var(--border-glass)"
                  fill="transparent"
                  strokeWidth={stroke}
                  r={normalizedRadius}
                  cx={radius}
                  cy={radius}
                />
                {/* Foreground circle */}
                <circle
                  className="progress-ring-circle"
                  stroke="var(--primary)"
                  fill="transparent"
                  strokeWidth={stroke}
                  strokeDasharray={circumference + ' ' + circumference}
                  style={{ strokeDashoffset }}
                  strokeLinecap="round"
                  r={normalizedRadius}
                  cx={radius}
                  cy={radius}
                />
              </svg>
            </div>
          </div>
        )}

        {/* Theme Switcher */}
        <button
          onClick={toggleTheme}
          style={{
            padding: '10px',
            borderRadius: '50%',
            backgroundColor: 'var(--border-glass)',
            color: 'var(--text-primary)',
            boxShadow: 'var(--shadow-sm)',
          }}
          title={theme === 'light' ? 'Activer le mode sombre' : 'Activer le mode clair'}
          aria-label={theme === 'light' ? 'Activer le mode sombre' : 'Activer le mode clair'}
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>
    </header>
  );
};
