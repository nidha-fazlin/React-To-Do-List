import React, { useState, useRef, useEffect } from 'react';
import { Plus, Calendar, Tag, AlertTriangle, X } from 'lucide-react';

interface TodoInputProps {
  onAddTodo: (todo: {
    title: string;
    description: string;
    priority: 'low' | 'medium' | 'high';
    category: string;
    dueDate?: string;
  }) => void;
  availableCategories: string[];
}

export const TodoInput: React.FC<TodoInputProps> = ({ onAddTodo, availableCategories }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('low');
  const [category, setCategory] = useState('Personal');
  const [customCategory, setCustomCategory] = useState('');
  const [showCustomCategoryInput, setShowCustomCategoryInput] = useState(false);
  const [dueDate, setDueDate] = useState('');
  
  const containerRef = useRef<HTMLFormElement>(null);

  // Close input details if user clicks outside the form and inputs are empty
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current && 
        !containerRef.current.contains(event.target as Node) && 
        title.trim() === '' && 
        description.trim() === ''
      ) {
        setIsExpanded(false);
        setShowCustomCategoryInput(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [title, description]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const finalCategory = showCustomCategoryInput && customCategory.trim() 
      ? customCategory.trim() 
      : category;

    onAddTodo({
      title: title.trim(),
      description: description.trim(),
      priority,
      category: finalCategory,
      dueDate: dueDate || undefined
    });

    // Reset Form
    setTitle('');
    setDescription('');
    setPriority('low');
    setCategory('Personal');
    setCustomCategory('');
    setShowCustomCategoryInput(false);
    setDueDate('');
    setIsExpanded(false);
  };

  const handleCancel = () => {
    setTitle('');
    setDescription('');
    setPriority('low');
    setCategory('Personal');
    setCustomCategory('');
    setShowCustomCategoryInput(false);
    setDueDate('');
    setIsExpanded(false);
  };

  const categoriesToRender = Array.from(new Set(['Personal', 'Work', 'Wellness', 'Shopping', ...availableCategories]));

  return (
    <form 
      ref={containerRef}
      onSubmit={handleSubmit}
      className="glass-panel" 
      style={{ 
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        gap: isExpanded ? '1.25rem' : '0rem',
        overflow: 'hidden',
        transition: 'all var(--transition-normal)'
      }}
    >
      {/* Primary Input */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', width: '100%' }}>
        <button
          type="button"
          onClick={() => setIsExpanded(true)}
          style={{
            background: 'var(--accent-glow)',
            color: 'var(--accent-primary)',
            border: 'none',
            borderRadius: 'var(--border-radius-full)',
            width: '28px',
            height: '28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            flexShrink: 0
          }}
        >
          <Plus size={18} />
        </button>
        <input
          type="text"
          placeholder="Add a new task..."
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (!isExpanded) setIsExpanded(true);
          }}
          onFocus={() => setIsExpanded(true)}
          className="input-field"
          style={{ 
            border: 'none', 
            background: 'transparent', 
            padding: '0.4rem 0',
            fontSize: '1.05rem',
            fontWeight: 500,
            boxShadow: 'none'
          }}
        />
      </div>

      {/* Expanded Details Form */}
      {isExpanded && (
        <div 
          className="animate-slide-in"
          style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '1.25rem',
            borderTop: '1px solid var(--border-color)',
            paddingTop: '1rem'
          }}
        >
          {/* Description Textarea */}
          <div className="form-group">
            <label htmlFor="todo-desc">Description</label>
            <textarea
              id="todo-desc"
              placeholder="Add details, notes, or subtasks..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="input-field"
              rows={2}
              style={{ resize: 'none', fontFamily: 'inherit' }}
            />
          </div>

          {/* Details Options Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            {/* Category Select */}
            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Tag size={13} />
                Category
              </label>
              {!showCustomCategoryInput ? (
                <select
                  value={category}
                  onChange={(e) => {
                    if (e.target.value === 'custom') {
                      setShowCustomCategoryInput(true);
                    } else {
                      setCategory(e.target.value);
                    }
                  }}
                  className="input-field"
                  style={{ cursor: 'pointer' }}
                >
                  {categoriesToRender.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                  <option value="custom">+ New Category...</option>
                </select>
              ) : (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    type="text"
                    placeholder="Category name"
                    value={customCategory}
                    onChange={(e) => setCustomCategory(e.target.value)}
                    className="input-field"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setShowCustomCategoryInput(false);
                      setCustomCategory('');
                    }}
                    className="btn btn-icon"
                    style={{ flexShrink: 0 }}
                  >
                    <X size={16} />
                  </button>
                </div>
              )}
            </div>

            {/* Due Date Picker */}
            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Calendar size={13} />
                Due Date
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="input-field"
                style={{ cursor: 'pointer' }}
              />
            </div>
          </div>

          {/* Priority Selection */}
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <AlertTriangle size={13} />
              Priority
            </label>
            <div style={{ display: 'flex', gap: '0.5rem', width: '100%' }}>
              {(['low', 'medium', 'high'] as const).map((lvl) => {
                const colors = {
                  low: { border: 'var(--priority-low-color)', bg: 'var(--priority-low-bg)' },
                  medium: { border: 'var(--priority-medium-color)', bg: 'var(--priority-medium-bg)' },
                  high: { border: 'var(--priority-high-color)', bg: 'var(--priority-high-bg)' }
                }[lvl];
                
                const isSelected = priority === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setPriority(lvl)}
                    style={{
                      flex: 1,
                      padding: '0.5rem',
                      borderRadius: 'var(--border-radius-md)',
                      border: `1.5px solid ${isSelected ? colors.border : 'var(--border-color)'}`,
                      background: isSelected ? colors.bg : 'var(--bg-input)',
                      color: isSelected ? colors.border : 'var(--text-secondary)',
                      fontWeight: 600,
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      transition: 'all var(--transition-fast)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}
                  >
                    {lvl}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
            <button
              type="button"
              onClick={handleCancel}
              className="btn btn-icon"
              style={{ padding: '0.6rem 1.2rem', fontWeight: 500 }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!title.trim()}
              className="btn btn-primary"
              style={{ opacity: title.trim() ? 1 : 0.5, cursor: title.trim() ? 'pointer' : 'not-allowed' }}
            >
              Add Task
            </button>
          </div>
        </div>
      )}
    </form>
  );
};
