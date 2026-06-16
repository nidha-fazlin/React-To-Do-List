import { useState, useEffect } from 'react';
import { TodoInput } from './components/TodoInput';
import { TodoItem } from './components/TodoItem';
import { TodoFilters } from './components/TodoFilters';
import { TodoStats } from './components/TodoStats';
import { ThemeToggle } from './components/ThemeToggle';
import { CheckCircle2, ClipboardList } from 'lucide-react';

const generateUUID = () => {
  if (typeof window !== 'undefined' && window.crypto && window.crypto.randomUUID) {
    return window.crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  category: string;
  dueDate?: string;
  createdAt: string;
}

const DEFAULT_TODOS: Todo[] = [
  {
    id: '1',
    title: '🚀 Build a premium React To-Do List',
    description: 'Implement a beautiful, responsive, glassmorphic layout, priority badges, custom checkbox animations, and local storage support.',
    completed: true,
    priority: 'high',
    category: 'Work',
    dueDate: new Date().toISOString().split('T')[0],
    createdAt: new Date(Date.now() - 172800000).toISOString()
  },
  {
    id: '2',
    title: '🍵 Practice morning mindfulness',
    description: 'Spend 10 minutes in silent meditation and deep breathing to start the day with focus.',
    completed: false,
    priority: 'medium',
    category: 'Wellness',
    dueDate: new Date().toISOString().split('T')[0],
    createdAt: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: '3',
    title: '🛒 Buy fresh groceries',
    description: 'Pick up avocados, organic berries, leafy greens, and sourdough bread from the farmers market.',
    completed: false,
    priority: 'low',
    category: 'Shopping',
    dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    createdAt: new Date().toISOString()
  }
];

export default function App() {
  // 1. Theme State & Storage
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
    // Fallback to system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      return 'light';
    }
    return 'dark';
  });

  // 2. Todos State & Storage
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem('todos');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          // Validate structure defensively to prevent crashes from legacy or malformed localStorage entries
          const validTodos = parsed.filter(todo => 
            todo && 
            typeof todo === 'object' && 
            typeof todo.id === 'string' && 
            typeof todo.title === 'string'
          );
          return validTodos.map(todo => ({
            id: todo.id,
            title: todo.title,
            description: typeof todo.description === 'string' ? todo.description : '',
            completed: typeof todo.completed === 'boolean' ? todo.completed : false,
            priority: ['low', 'medium', 'high'].includes(todo.priority) ? todo.priority : 'low',
            category: typeof todo.category === 'string' ? todo.category : 'Personal',
            dueDate: typeof todo.dueDate === 'string' ? todo.dueDate : undefined,
            createdAt: typeof todo.createdAt === 'string' ? todo.createdAt : new Date().toISOString()
          }));
        }
      } catch (e) {
        console.error('Error parsing todos from localStorage', e);
      }
    }
    return DEFAULT_TODOS;
  });

  // 3. Filters & Search State
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // Synchronize theme attribute on mount and theme state change
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Synchronize todos to local storage
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  // Add Todo Handler
  const handleAddTodo = (newTodo: {
    title: string;
    description: string;
    priority: 'low' | 'medium' | 'high';
    category: string;
    dueDate?: string;
  }) => {
    const todo: Todo = {
      id: generateUUID(),
      completed: false,
      createdAt: new Date().toISOString(),
      ...newTodo
    };
    setTodos(prev => [todo, ...prev]);
  };

  // Toggle Completion Handler
  const handleToggleComplete = (id: string) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Delete Todo Handler
  const handleDeleteTodo = (id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  // Edit Todo Handler
  const handleEditTodo = (id: string, updatedFields: Partial<Todo>) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, ...updatedFields } : todo
      )
    );
  };

  // Reset Filters Handler
  const handleResetFilters = () => {
    setSearch('');
    setStatusFilter('all');
    setPriorityFilter('all');
    setCategoryFilter('all');
    setSortBy('newest');
  };

  // Extract all categories currently present in list to use for filtering dropdowns
  const availableCategories = Array.from(new Set(todos.map(todo => todo.category)));

  // Filter & Sort Logic
  const filteredTodos = todos
    .filter(todo => {
      const matchesSearch = 
        todo.title.toLowerCase().includes(search.toLowerCase()) ||
        (todo.description && todo.description.toLowerCase().includes(search.toLowerCase()));
      
      const matchesStatus = 
        statusFilter === 'all' || 
        (statusFilter === 'active' && !todo.completed) ||
        (statusFilter === 'completed' && todo.completed);
      
      const matchesPriority = 
        priorityFilter === 'all' || 
        todo.priority === priorityFilter;
      
      const matchesCategory = 
        categoryFilter === 'all' || 
        todo.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'oldest') {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      if (sortBy === 'priority') {
        const priorityWeight = { high: 3, medium: 2, low: 1 };
        return priorityWeight[b.priority] - priorityWeight[a.priority];
      }
      if (sortBy === 'dueDate') {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      }
      // Default: newest first
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  return (
    <div style={{ position: 'relative', minHeight: '100vh', width: '100%' }}>
      {/* Background Decorative Orbs */}
      <div className="glow-orb glow-orb-1" />
      <div className="glow-orb glow-orb-2" />

      <div className="app-container">
        {/* Header */}
        <header className="header">
          <div className="brand-section">
            <h1>To-Do List</h1>
            <p>Organize your day with precision and style</p>
          </div>
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </header>

        {/* Task Completion Statistics Card */}
        <TodoStats total={todos.length} completed={todos.filter(t => t.completed).length} />

        {/* Task Input Section */}
        <TodoInput onAddTodo={handleAddTodo} availableCategories={availableCategories} />

        {/* Search, Filter & Sorting Panel */}
        <TodoFilters
          search={search}
          setSearch={setSearch}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          priorityFilter={priorityFilter}
          setPriorityFilter={setPriorityFilter}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          sortBy={sortBy}
          setSortBy={setSortBy}
          categories={availableCategories}
          resetFilters={handleResetFilters}
        />

        {/* Tasks List */}
        <main style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {filteredTodos.length > 0 ? (
            filteredTodos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggleComplete={handleToggleComplete}
                onDelete={handleDeleteTodo}
                onEdit={handleEditTodo}
                availableCategories={availableCategories}
              />
            ))
          ) : (
            /* Empty State Panel */
            <div 
              className="glass-panel" 
              style={{ 
                padding: '3rem 1.5rem', 
                textAlign: 'center', 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                gap: '1rem',
                justifyContent: 'center'
              }}
            >
              {search || statusFilter !== 'all' || priorityFilter !== 'all' || categoryFilter !== 'all' ? (
                <>
                  <ClipboardList size={48} style={{ color: 'var(--text-muted)', strokeWidth: 1.5 }} />
                  <div>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 600 }}>No results found</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                      Try adjusting or resetting your search filters.
                    </p>
                  </div>
                  <button 
                    onClick={handleResetFilters} 
                    className="btn btn-primary"
                    style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem', marginTop: '0.5rem' }}
                  >
                    Clear All Filters
                  </button>
                </>
              ) : (
                <>
                  <CheckCircle2 size={48} style={{ color: 'var(--priority-low-color)', strokeWidth: 1.5 }} />
                  <div>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 600 }}>All caught up!</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                      No tasks in this list. Add a new task above to get started.
                    </p>
                  </div>
                </>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
