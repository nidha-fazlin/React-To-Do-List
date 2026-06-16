import React from 'react';
import { CheckCircle2, ListTodo } from 'lucide-react';

interface TodoStatsProps {
  total: number;
  completed: number;
}

export const TodoStats: React.FC<TodoStatsProps> = ({ total, completed }) => {
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-primary)' }}>Your Progress</h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            {completed} of {total} tasks completed
          </p>
        </div>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ListTodo size={18} style={{ color: 'var(--accent-primary)' }} />
            <div>
              <div style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)' }}>{total - completed}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Active</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CheckCircle2 size={18} style={{ color: 'var(--priority-low-color)' }} />
            <div>
              <div style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)' }}>{completed}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Done</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ width: '100%', height: '8px', background: 'var(--border-color)', borderRadius: 'var(--border-radius-full)', overflow: 'hidden', position: 'relative' }}>
        <div 
          style={{ 
            height: '100%', 
            width: `${percentage}%`, 
            background: 'linear-gradient(90deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)', 
            borderRadius: 'var(--border-radius-full)',
            transition: 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
            boxShadow: '0 0 8px var(--accent-glow)'
          }}
        />
      </div>

      {total > 0 && percentage === 100 && (
        <div style={{ fontSize: '0.9rem', color: 'var(--priority-low-color)', fontWeight: 600, textAlign: 'center', animation: 'slideIn 0.3s ease' }}>
          🎉 Outstanding! You've completed every single task on your list!
        </div>
      )}
    </div>
  );
};
