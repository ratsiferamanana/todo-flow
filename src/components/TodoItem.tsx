import React from 'react';
import { Edit2, Trash2, Calendar, Folder } from 'lucide-react';
import type { Todo } from '../types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onEdit, onDelete }) => {
  const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date(new Date().setHours(0, 0, 0, 0)) && !todo.completed;

  // Nice date formatter
  const formatDueDate = (dateStr: string) => {
    const today = new Date();
    today.setHours(0,0,0,0);
    const target = new Date(dateStr);
    target.setHours(0,0,0,0);

    const diffTime = target.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Aujourd'hui";
    if (diffDays === 1) return "Demain";
    if (diffDays === -1) return "Hier";
    if (diffDays > 1 && diffDays < 7) {
      // Return day name in French
      return target.toLocaleDateString('fr-FR', { weekday: 'long' });
    }
    return target.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const getPriorityLabel = (p: 'low' | 'medium' | 'high') => {
    switch (p) {
      case 'low': return 'Basse';
      case 'medium': return 'Moyenne';
      case 'high': return 'Haute';
    }
  };

  return (
    <div 
      className={`todo-item-container glass-card animate-fade-in`}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '1rem',
        padding: '1.25rem',
        marginBottom: '0.75rem',
        borderRadius: 'var(--radius-md)',
        opacity: todo.completed ? 0.75 : 1,
        borderLeft: `5px solid ${
          todo.completed 
            ? 'var(--text-muted)' 
            : todo.priority === 'high' 
              ? 'var(--danger)' 
              : todo.priority === 'medium' 
                ? 'var(--warning)' 
                : 'var(--success)'
        }`
      }}
    >
      {/* Radio button indicating completion status */}
      <button
        onClick={() => onToggle(todo.id)}
        className={`custom-radio ${todo.completed ? 'checked' : ''}`}
        style={{ marginTop: '3px', flexShrink: 0 }}
        title={todo.completed ? 'Marquer comme non terminée' : 'Marquer comme terminée'}
        aria-label={todo.completed ? 'Marquer comme non terminée' : 'Marquer comme terminée'}
      >
        <span className="checkmark" />
      </button>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
        <span 
          style={{
            fontSize: '1.1rem',
            fontWeight: 500,
            textDecoration: todo.completed ? 'line-through' : 'none',
            color: todo.completed ? 'var(--text-muted)' : 'var(--text-primary)',
            wordBreak: 'break-word',
            transition: 'color 0.2s, text-decoration 0.2s',
          }}
        >
          {todo.title}
        </span>

        {todo.description && (
          <p 
            style={{
              fontSize: '0.9rem',
              color: 'var(--text-secondary)',
              margin: 0,
              textDecoration: todo.completed ? 'line-through' : 'none',
              opacity: todo.completed ? 0.6 : 0.85,
              wordBreak: 'break-word',
            }}
          >
            {todo.description}
          </p>
        )}

        {/* Metadata Badges */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.25rem' }}>
          {/* Priority */}
          <span className={`badge badge-${todo.priority}`}>
            {getPriorityLabel(todo.priority)}
          </span>

          {/* Category */}
          {todo.category && (
            <span 
              className="badge" 
              style={{ 
                background: 'var(--border-glass)', 
                color: 'var(--text-secondary)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem'
              }}
            >
              <Folder size={11} />
              {todo.category}
            </span>
          )}

          {/* Due date */}
          {todo.dueDate && (
            <span 
              className="badge" 
              style={{ 
                background: isOverdue ? 'var(--danger-glow)' : 'var(--border-glass)', 
                color: isOverdue ? 'var(--danger)' : 'var(--text-secondary)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                fontWeight: isOverdue ? 600 : 500,
              }}
            >
              <Calendar size={11} />
              {formatDueDate(todo.dueDate)}
              {isOverdue && " (En retard)"}
            </span>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div 
        style={{
          display: 'flex',
          gap: '0.5rem',
          alignSelf: 'center',
          flexShrink: 0,
        }}
      >
        <button
          onClick={() => onEdit(todo)}
          style={{
            padding: '8px',
            color: 'var(--text-secondary)',
            backgroundColor: 'var(--border-glass)',
            borderRadius: '50%',
          }}
          title="Modifier la tâche"
          aria-label="Modifier la tâche"
        >
          <Edit2 size={16} />
        </button>

        <button
          onClick={() => onDelete(todo.id)}
          style={{
            padding: '8px',
            color: 'var(--danger)',
            backgroundColor: 'var(--danger-glow)',
            borderRadius: '50%',
          }}
          title="Supprimer la tâche"
          aria-label="Supprimer la tâche"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
};
