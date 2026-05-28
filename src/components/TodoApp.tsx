import React, { useState, useEffect } from 'react';
import { TodoHeader } from './TodoHeader';
import { TodoInput } from './TodoInput';
import { TodoFilters } from './TodoFilters';
import { TodoItem } from './TodoItem';
import { EditModal } from './EditModal';
import { ToastContainer } from './Toast';
import { AssistantWidget } from './AssistantWidget';
import type { Todo, FilterStatus, FilterPriority, SortOption } from '../types';
import { CheckCircle, ClipboardList } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'todoflow_tasks';
const THEME_STORAGE_KEY = 'todoflow_theme';

const DEFAULT_TODOS: Todo[] = [
  {
    id: 'demo-1',
    title: 'Découvrir le mode sombre en cliquant sur le bouton 🌙',
    description: 'Basculez entre le mode clair et le mode sombre en haut à droite pour apprécier le style moderne.',
    completed: false,
    priority: 'low',
    category: 'Astuce',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
  },
  {
    id: 'demo-2',
    title: 'Essayer de modifier cette tâche avec le bouton d\'édition',
    description: 'Double-cliquez ou cliquez sur le crayon à droite pour ouvrir la fenêtre de dialogue moderne.',
    completed: false,
    priority: 'medium',
    category: 'Démo',
    dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: 'demo-3',
    title: 'Cliquer sur le cercle "radio" à gauche pour terminer cette tâche',
    description: 'Un magnifique effet visuel s\'affichera et mettra à jour la barre de progression en haut.',
    completed: false,
    priority: 'high',
    category: 'Tutoriel',
    createdAt: new Date().toISOString(),
  }
];

export const TodoApp: React.FC = () => {
  // --- STATE ---
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    return saved ? JSON.parse(saved) : DEFAULT_TODOS;
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [priorityFilter, setPriorityFilter] = useState<FilterPriority>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('createdAt-desc');

  // Modal and Toast States
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [toasts, setToasts] = useState<Array<{
    id: string;
    message: string;
    actionLabel?: string;
    onAction?: () => void;
  }>>([]);

  // --- EFFECTS ---
  // Sync todos to LocalStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  // Sync theme to document element and LocalStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  // --- HANDLERS ---
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Add toast helper
  const addToast = (message: string, actionLabel?: string, onAction?: () => void) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, actionLabel, onAction }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // CREATE Todo
  const handleAddTodo = (
    title: string,
    description?: string,
    priority: 'low' | 'medium' | 'high' = 'medium',
    dueDate?: string,
    category?: string
  ) => {
    const newTodo: Todo = {
      id: Math.random().toString(36).substring(2, 9),
      title,
      description,
      completed: false,
      priority,
      dueDate,
      category,
      createdAt: new Date().toISOString(),
    };

    setTodos((prev) => [newTodo, ...prev]);
    addToast('Tâche ajoutée avec succès !');
  };

  // TOGGLE Todo completion
  const handleToggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) => {
        if (todo.id === id) {
          const newStatus = !todo.completed;
          if (newStatus) {
            addToast(`Tâche "${todo.title.substring(0, 15)}..." terminée ! 🎉`);
          }
          return { ...todo, completed: newStatus };
        }
        return todo;
      })
    );
  };

  // UPDATE Todo
  const handleSaveTodo = (updatedTodo: Todo) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === updatedTodo.id ? updatedTodo : todo))
    );
    addToast('Tâche modifiée !');
  };

  // DELETE Todo with Undo option
  const handleDeleteTodo = (id: string) => {
    const todoToDelete = todos.find((t) => t.id === id);
    if (!todoToDelete) return;

    // Filter out immediately in UI
    setTodos((prev) => prev.filter((t) => t.id !== id));

    // Show toast with undo action
    addToast('Tâche supprimée', 'Annuler', () => {
      // Re-insert deleted todo
      setTodos((prev) => [todoToDelete, ...prev]);
      addToast('Restauration effectuée !');
    });
  };

  // --- FILTER & SORT LOGIC ---
  const categories = Array.from(
    new Set(todos.map((todo) => todo.category).filter((cat): cat is string => !!cat))
  );

  const filteredTodos = todos
    .filter((todo) => {
      // Search Query Filter
      const matchesSearch =
        todo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (todo.description || '').toLowerCase().includes(searchQuery.toLowerCase());

      // Status Filter
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'active' && !todo.completed) ||
        (statusFilter === 'completed' && todo.completed);

      // Priority Filter
      const matchesPriority =
        priorityFilter === 'all' || todo.priority === priorityFilter;

      // Category Filter
      const matchesCategory =
        selectedCategory === 'all' || todo.category === selectedCategory;

      return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
    })
    .sort((a, b) => {
      // Sort logic
      if (sortBy === 'createdAt-desc') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sortBy === 'createdAt-asc') {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      if (sortBy === 'dueDate-asc') {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      }
      if (sortBy === 'priority-desc') {
        const priorityWeight = { high: 3, medium: 2, low: 1 };
        return priorityWeight[b.priority] - priorityWeight[a.priority];
      }
      return 0;
    });

  const completedCount = todos.filter((todo) => todo.completed).length;
  const totalCount = todos.length;

  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Header with stats and theme toggle */}
      <TodoHeader
        completedCount={completedCount}
        totalCount={totalCount}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* Input component to add tasks */}
      <TodoInput onAdd={handleAddTodo} />

      {/* Filters panel */}
      <TodoFilters
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        priorityFilter={priorityFilter}
        setPriorityFilter={setPriorityFilter}
        sortBy={sortBy}
        setSortBy={setSortBy}
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {/* Task List */}
      <main style={{ marginTop: '0.5rem' }}>
        {filteredTodos.length > 0 ? (
          filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggleTodo}
              onEdit={(t) => {
                setEditingTodo(t);
                setIsEditModalOpen(true);
              }}
              onDelete={handleDeleteTodo}
            />
          ))
        ) : (
          <div 
            className="glass-card" 
            style={{ 
              textAlign: 'center', 
              padding: '3rem 2rem', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              gap: '1rem',
              color: 'var(--text-secondary)'
            }}
          >
            {searchQuery || priorityFilter !== 'all' || selectedCategory !== 'all' ? (
              <>
                <ClipboardList size={48} style={{ opacity: 0.5, color: 'var(--text-muted)' }} />
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Aucune tâche ne correspond à vos filtres</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    Essayez d'effacer vos critères de recherche ou de modifier vos sélections.
                  </p>
                </div>
              </>
            ) : statusFilter === 'completed' ? (
              <>
                <ClipboardList size={48} style={{ opacity: 0.5, color: 'var(--text-muted)' }} />
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Aucune tâche terminée</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    Terminez des tâches en cliquant sur le bouton radio circulaire pour les voir ici.
                  </p>
                </div>
              </>
            ) : (
              <>
                <CheckCircle size={48} style={{ color: 'var(--success)', opacity: 0.8 }} />
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Félicitations ! Vous n'avez plus rien à faire.</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    Ajoutez une nouvelle tâche ci-dessus pour commencer votre journée.
                  </p>
                </div>
              </>
            )}
          </div>
        )}
      </main>

      {/* Edit Modal (mounted globally) */}
      <EditModal
        key={`${editingTodo?.id ?? 'closed'}-${isEditModalOpen ? 'open' : 'closed'}`}
        todo={editingTodo}
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setEditingTodo(null);
        }}
        onSave={handleSaveTodo}
      />

      {/* Toasts (Undo notifications) */}
      <ToastContainer toasts={toasts} onClose={removeToast} />

      {/* AI assistant powered by n8n */}
      <AssistantWidget />
    </div>
  );
};
