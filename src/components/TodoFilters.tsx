import React from 'react';
import { Search, RotateCcw } from 'lucide-react';

interface TodoFiltersProps {
  search: string;
  setSearch: (s: string) => void;
  statusFilter: 'all' | 'active' | 'completed';
  setStatusFilter: (f: 'all' | 'active' | 'completed') => void;
  priorityFilter: string;
  setPriorityFilter: (p: string) => void;
  categoryFilter: string;
  setCategoryFilter: (c: string) => void;
  sortBy: string;
  setSortBy: (s: string) => void;
  categories: string[];
  resetFilters: () => void;
}

export const TodoFilters: React.FC<TodoFiltersProps> = ({
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  priorityFilter,
  setPriorityFilter,
  categoryFilter,
  setCategoryFilter,
  sortBy,
  setSortBy,
  categories,
  resetFilters
}) => {
  const isFiltered = search !== '' || statusFilter !== 'all' || priorityFilter !== 'all' || categoryFilter !== 'all';

  return (
    <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Search and Tabs Row */}
      <div style={{ display: 'flex', flexDirection: 'row', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: '1 1 300px' }}>
          <Search 
            size={18} 
            style={{ 
              position: 'absolute', 
              left: '12px', 
              top: '50%', 
              transform: 'translateY(-50%)', 
              color: 'var(--text-muted)' 
            }} 
          />
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field"
            style={{ paddingLeft: '2.5rem' }}
          />
        </div>

        {/* Status filter tabs */}
        <div 
          className="glass-panel"
          style={{ 
            display: 'flex', 
            padding: '4px', 
            borderRadius: 'var(--border-radius-md)', 
            background: 'var(--bg-input)', 
            border: '1px solid var(--border-color)',
            flex: '0 1 auto',
            minWidth: '220px'
          }}
        >
          {(['all', 'active', 'completed'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              style={{
                flex: 1,
                padding: '0.5rem 0.75rem',
                borderRadius: '8px',
                border: 'none',
                background: statusFilter === status ? 'var(--bg-card-hover)' : 'transparent',
                color: statusFilter === status ? 'var(--text-primary)' : 'var(--text-secondary)',
                fontWeight: statusFilter === status ? 600 : 500,
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
                boxShadow: statusFilter === status ? '0 2px 8px rgba(0,0,0,0.1)' : 'none',
                textTransform: 'capitalize'
              }}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Advanced Filters and Sorts Row */}
      <div 
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', 
          gap: '0.75rem',
          alignItems: 'center'
        }}
      >
        {/* Category filter */}
        <div className="form-group">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="input-field"
            style={{ padding: '0.6rem 0.8rem', fontSize: '0.875rem', cursor: 'pointer' }}
          >
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Priority filter */}
        <div className="form-group">
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="input-field"
            style={{ padding: '0.6rem 0.8rem', fontSize: '0.875rem', cursor: 'pointer' }}
          >
            <option value="all">All Priorities</option>
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
        </div>

        {/* Sort option */}
        <div className="form-group">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input-field"
            style={{ padding: '0.6rem 0.8rem', fontSize: '0.875rem', cursor: 'pointer' }}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="priority">Priority: High to Low</option>
            <option value="dueDate">Due Date: Closest First</option>
          </select>
        </div>

        {/* Reset filter button */}
        {isFiltered && (
          <button
            onClick={resetFilters}
            className="btn"
            style={{
              padding: '0.6rem 1rem',
              fontSize: '0.85rem',
              background: 'rgba(239, 68, 68, 0.1)',
              color: '#ef4444',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              borderRadius: 'var(--border-radius-md)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.4rem',
              height: '38px'
            }}
          >
            <RotateCcw size={14} />
            Reset
          </button>
        )}
      </div>
    </div>
  );
};
