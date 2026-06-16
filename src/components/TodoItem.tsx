import React, { useState } from 'react';
import { Trash2, Edit2, Calendar, Check, X, Tag, AlertTriangle } from 'lucide-react';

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

interface TodoItemProps {
  todo: Todo;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, updatedTodo: Partial<Todo>) => void;
  availableCategories: string[];
}

export const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  onToggleComplete,
  onDelete,
  onEdit,
  availableCategories
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDesc, setEditDesc] = useState(todo.description || '');
  const [editPriority, setEditPriority] = useState(todo.priority);
  const [editCategory, setEditCategory] = useState(todo.category);
  const [editDueDate, setEditDueDate] = useState(todo.dueDate || '');

  const handleSave = () => {
    if (!editTitle.trim()) return;
    onEdit(todo.id, {
      title: editTitle.trim(),
      description: editDesc.trim(),
      priority: editPriority,
      category: editCategory,
      dueDate: editDueDate || undefined
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setEditDesc(todo.description || '');
    setEditPriority(todo.priority);
    setEditCategory(todo.category);
    setEditDueDate(todo.dueDate || '');
    setIsEditing(false);
  };

  const formatDueDate = (dateStr?: string) => {
    if (!dateStr) return null;
    
    // Parse input date (stored in YYYY-MM-DD from picker)
    // Create Date using local time to avoid timezone shift issues
    const [year, month, day] = dateStr.split('-').map(Number);
    const dueDate = new Date(year, month - 1, day);
    dueDate.setHours(0, 0, 0, 0);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return { text: 'Today', isOverdue: false, isUrgent: true };
    if (diffDays === 1) return { text: 'Tomorrow', isOverdue: false, isUrgent: true };
    if (diffDays === -1) return { text: 'Yesterday', isOverdue: true, isUrgent: false };
    if (diffDays < 0) {
      return { text: `Overdue (${Math.abs(diffDays)}d ago)`, isOverdue: true, isUrgent: false };
    }
    
    const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
    return { 
      text: dueDate.toLocaleDateString(undefined, options), 
      isOverdue: false, 
      isUrgent: diffDays <= 3 
    };
  };

  const dateInfo = formatDueDate(todo.dueDate);

  // Category Color Map (fallback hashes or presets)
  const getCategoryColor = (cat: string) => {
    const defaultCats: Record<string, string> = {
      personal: 'var(--cat-personal)',
      work: 'var(--cat-work)',
      wellness: 'var(--cat-wellness)',
      shopping: 'var(--cat-finance)',
    };
    const key = cat.toLowerCase();
    if (defaultCats[key]) return defaultCats[key];

    // Compute a hash color for custom categories
    let hash = 0;
    for (let i = 0; i < cat.length; i++) {
      hash = cat.charCodeAt(i) + ((hash << 5) - hash);
    }
    const hue = Math.abs(hash % 360);
    return `hsl(${hue}, 70%, 55%)`;
  };

  const categoryColor = getCategoryColor(todo.category);

  return (
    <div 
      className="glass-panel" 
      style={{ 
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
        animation: 'slideIn 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        opacity: todo.completed ? 0.75 : 1,
        borderLeft: `4px solid ${todo.completed ? 'var(--text-muted)' : `var(--priority-${todo.priority}-color)`}`,
        transition: 'all var(--transition-normal)'
      }}
    >
      {isEditing ? (
        /* Edit Mode Form */
        <div className="todo-edit-form animate-slide-in">
          <div className="form-group todo-edit-fullwidth">
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="input-field"
              placeholder="Task Title"
              style={{ fontWeight: 600 }}
              required
            />
          </div>

          <div className="form-group todo-edit-fullwidth">
            <textarea
              value={editDesc}
              onChange={(e) => setEditDesc(e.target.value)}
              className="input-field"
              placeholder="Description (optional)"
              rows={2}
              style={{ resize: 'none', fontSize: '0.9rem' }}
            />
          </div>

          <div className="form-group">
            <label style={{ fontSize: '0.75rem' }}>Category</label>
            <select
              value={editCategory}
              onChange={(e) => setEditCategory(e.target.value)}
              className="input-field"
              style={{ padding: '0.5rem', fontSize: '0.85rem' }}
            >
              {Array.from(new Set(['Personal', 'Work', 'Wellness', 'Shopping', ...availableCategories])).map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label style={{ fontSize: '0.75rem' }}>Priority</label>
            <select
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value as 'low' | 'medium' | 'high')}
              className="input-field"
              style={{ padding: '0.5rem', fontSize: '0.85rem' }}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="form-group">
            <label style={{ fontSize: '0.75rem' }}>Due Date</label>
            <input
              type="date"
              value={editDueDate}
              onChange={(e) => setEditDueDate(e.target.value)}
              className="input-field"
              style={{ padding: '0.5rem', fontSize: '0.85rem' }}
            />
          </div>

          <div 
            className="todo-edit-fullwidth" 
            style={{ 
              display: 'flex', 
              justifyContent: 'flex-end', 
              gap: '0.5rem',
              marginTop: '0.5rem',
              borderTop: '1px solid var(--border-color)',
              paddingTop: '0.75rem' 
            }}
          >
            <button 
              onClick={handleCancel} 
              className="btn" 
              style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}
            >
              <X size={14} /> Cancel
            </button>
            <button 
              onClick={handleSave} 
              className="btn btn-primary" 
              style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}
              disabled={!editTitle.trim()}
            >
              <Check size={14} /> Save
            </button>
          </div>
        </div>
      ) : (
        /* View Mode Card Content */
        <>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
            {/* Custom Checkbox */}
            <div 
              onClick={() => onToggleComplete(todo.id)}
              className={`custom-checkbox ${todo.completed ? 'completed' : ''}`}
              style={{ marginTop: '0.2rem' }}
            >
              <Check />
            </div>

            {/* Title & Description */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <h3 
                style={{ 
                  fontSize: '1.05rem', 
                  fontWeight: 600, 
                  textDecoration: todo.completed ? 'line-through' : 'none',
                  color: todo.completed ? 'var(--text-muted)' : 'var(--text-primary)',
                  wordBreak: 'break-word',
                  transition: 'color var(--transition-fast)'
                }}
              >
                {todo.title}
              </h3>
              {todo.description && (
                <p 
                  style={{ 
                    fontSize: '0.875rem', 
                    color: 'var(--text-secondary)', 
                    marginTop: '0.25rem',
                    textDecoration: todo.completed ? 'line-through' : 'none',
                    wordBreak: 'break-word',
                    lineHeight: '1.4'
                  }}
                >
                  {todo.description}
                </p>
              )}
            </div>

            {/* Action buttons */}
            <div style={{ display: 'flex', gap: '0.25rem', flexShrink: 0 }}>
              <button 
                onClick={() => setIsEditing(true)} 
                className="btn-icon"
                title="Edit task"
              >
                <Edit2 size={15} />
              </button>
              <button 
                onClick={() => onDelete(todo.id)} 
                className="btn-icon btn-icon-danger"
                title="Delete task"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>

          {/* Badges/Meta Row */}
          <div 
            style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              flexWrap: 'wrap', 
              gap: '0.5rem',
              borderTop: '1px solid var(--border-color)',
              paddingTop: '0.75rem',
              marginTop: '0.25rem'
            }}
          >
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
              {/* Category tag */}
              <span 
                className="badge" 
                style={{ 
                  background: `${categoryColor}15`, 
                  color: categoryColor,
                  border: `1px solid ${categoryColor}30`
                }}
              >
                <Tag size={10} />
                {todo.category}
              </span>

              {/* Priority badge */}
              <span className={`badge badge-priority-${todo.priority}`}>
                <AlertTriangle size={10} />
                {todo.priority}
              </span>
            </div>

            {/* Due date status */}
            {dateInfo && (
              <span 
                style={{ 
                  fontSize: '0.75rem', 
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                  color: todo.completed 
                    ? 'var(--text-muted)' 
                    : dateInfo.isOverdue 
                      ? 'var(--priority-high-color)' 
                      : dateInfo.isUrgent 
                        ? 'var(--priority-medium-color)' 
                        : 'var(--text-secondary)'
                }}
              >
                <Calendar size={12} />
                {dateInfo.text}
              </span>
            )}
          </div>
        </>
      )}
    </div>
  );
};
