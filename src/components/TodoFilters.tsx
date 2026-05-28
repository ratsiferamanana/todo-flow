import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import type { FilterStatus, FilterPriority, SortOption } from '../types';

interface TodoFiltersProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  statusFilter: FilterStatus;
  setStatusFilter: (status: FilterStatus) => void;
  priorityFilter: FilterPriority;
  setPriorityFilter: (priority: FilterPriority) => void;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
  categories: string[];
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

export const TodoFilters: React.FC<TodoFiltersProps> = ({
  searchQuery,
  setSearchQuery,
  statusFilter,
  setStatusFilter,
  priorityFilter,
  setPriorityFilter,
  sortBy,
  setSortBy,
  categories,
  selectedCategory,
  setSelectedCategory,
}) => {
  return (
    <div className="glass-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Search Input */}
      <div style={{ position: 'relative' }}>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Rechercher une tâche..."
          style={{ paddingLeft: '2.5rem' }}
        />
        <Search
          size={18}
          style={{
            position: 'absolute',
            left: '0.85rem',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Tabs / Filters Container */}
      <div 
        style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '0.75rem',
          borderTop: '1px solid var(--border-glass)',
          paddingTop: '0.75rem' 
        }}
      >
        {/* Status Filters (Tabs) */}
        <div style={{ display: 'flex', gap: '0.35rem', overflowX: 'auto', paddingBottom: '2px' }}>
          {(['all', 'active', 'completed'] as FilterStatus[]).map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              style={{
                padding: '0.5rem 1rem',
                fontSize: '0.9rem',
                fontWeight: 500,
                borderRadius: 'var(--radius-sm)',
                backgroundColor: statusFilter === status ? 'var(--primary)' : 'transparent',
                color: statusFilter === status ? 'white' : 'var(--text-secondary)',
                border: statusFilter === status ? 'none' : '1px solid var(--border-glass)',
                flexShrink: 0,
              }}
            >
              {status === 'all' && 'Toutes'}
              {status === 'active' && 'En cours'}
              {status === 'completed' && 'Terminées'}
            </button>
          ))}
        </div>

        {/* Dropdowns for Priority, Category and Sorting */}
        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', 
            gap: '0.5rem',
            alignItems: 'center'
          }}
        >
          {/* Priority filter */}
          <div>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value as FilterPriority)}
              style={{ fontSize: '0.85rem', padding: '0.5rem' }}
              title="Filtrer par priorité"
            >
              <option value="all">Priorité : Toutes</option>
              <option value="low">Priorité : Basse</option>
              <option value="medium">Priorité : Moyenne</option>
              <option value="high">Priorité : Haute</option>
            </select>
          </div>

          {/* Category Filter */}
          {categories.length > 0 && (
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                style={{ fontSize: '0.85rem', padding: '0.5rem' }}
                title="Filtrer par catégorie"
              >
                <option value="all">Catégorie : Toutes</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Sorting */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <SlidersHorizontal size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              style={{ fontSize: '0.85rem', padding: '0.5rem' }}
              title="Trier par"
            >
              <option value="createdAt-desc">Plus récentes</option>
              <option value="createdAt-asc">Plus anciennes</option>
              <option value="dueDate-asc">Échéance proche</option>
              <option value="priority-desc">Priorité haute</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
