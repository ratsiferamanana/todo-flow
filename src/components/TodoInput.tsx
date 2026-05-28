import React, { useState } from 'react';
import { Plus, Calendar, Flag, Folder, Sparkles } from 'lucide-react';

interface TodoInputProps {
  onAdd: (
    title: string,
    description?: string,
    priority?: 'low' | 'medium' | 'high',
    dueDate?: string,
    category?: string
  ) => void;
}

export const TodoInput: React.FC<TodoInputProps> = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [dueDate, setDueDate] = useState('');
  const [category, setCategory] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Veuillez entrer un titre pour la tâche');
      return;
    }

    onAdd(
      title.trim(),
      description.trim() || undefined,
      priority,
      dueDate || undefined,
      category.trim() || undefined
    );

    // Reset fields
    setTitle('');
    setDescription('');
    setPriority('medium');
    setDueDate('');
    setCategory('');
    setIsExpanded(false);
    setError('');
  };

  const handleTitleFocus = () => {
    setIsExpanded(true);
  };

  return (
    <div className="glass-card" style={{ padding: '1.25rem', marginBottom: '1.5rem' }}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {/* Main Input row */}
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <input
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (e.target.value.trim()) setError('');
              }}
              onFocus={handleTitleFocus}
              placeholder="Ajouter une tâche..."
              style={{
                fontSize: '1.05rem',
                paddingRight: '2rem',
                border: error ? '1px solid var(--danger)' : '1px solid var(--border-glass)',
              }}
            />
            {title && !isExpanded && (
              <span 
                style={{ 
                  position: 'absolute', 
                  right: '0.85rem', 
                  top: '50%', 
                  transform: 'translateY(-50%)',
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.2rem'
                }}
              >
                <Sparkles size={12} /> Détails
              </span>
            )}
          </div>
          
          {!isExpanded && (
            <button
              type="submit"
              style={{
                backgroundColor: 'var(--primary)',
                color: 'white',
                padding: '0.75rem',
                borderRadius: 'var(--radius-sm)',
                boxShadow: '0 4px 12px var(--primary-glow)',
              }}
              title="Ajouter rapidement"
              aria-label="Ajouter rapidement"
            >
              <Plus size={20} />
            </button>
          )}
        </div>

        {error && (
          <span style={{ fontSize: '0.8rem', color: 'var(--danger)', marginTop: '-0.4rem', display: 'block' }}>
            {error}
          </span>
        )}

        {/* Expanded options */}
        {isExpanded && (
          <div 
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '0.85rem',
              animation: 'fadeIn 0.25s ease-out forwards',
              borderTop: '1px solid var(--border-glass)',
              paddingTop: '0.85rem',
            }}
          >
            {/* Description */}
            <div>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Description optionnelle..."
                rows={2}
                style={{ resize: 'none', fontSize: '0.9rem' }}
              />
            </div>

            {/* Metadatas grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.75rem' }}>
              {/* Priority Select */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Flag size={12} /> Priorité
                </span>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as 'low' | 'medium' | 'high')}
                  style={{ fontSize: '0.9rem', padding: '0.5rem' }}
                >
                  <option value="low">Basse</option>
                  <option value="medium">Moyenne</option>
                  <option value="high">Haute</option>
                </select>
              </div>

              {/* Due Date Input */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Calendar size={12} /> Date d'échéance
                </span>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  style={{ fontSize: '0.9rem', padding: '0.5rem' }}
                />
              </div>

              {/* Category Input */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Folder size={12} /> Catégorie
                </span>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="Travail, Perso..."
                  style={{ fontSize: '0.9rem', padding: '0.5rem' }}
                />
              </div>
            </div>

            {/* Action buttons */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginTop: '0.25rem' }}>
              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                style={{
                  padding: '0.6rem 1rem',
                  fontSize: '0.9rem',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border-glass)',
                  borderRadius: 'var(--radius-sm)',
                }}
              >
                Réduire
              </button>
              <button
                type="submit"
                style={{
                  padding: '0.6rem 1.25rem',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  backgroundColor: 'var(--primary)',
                  color: 'white',
                  borderRadius: 'var(--radius-sm)',
                  boxShadow: '0 4px 12px var(--primary-glow)',
                  gap: '0.4rem',
                }}
              >
                <Plus size={16} />
                Ajouter
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};
