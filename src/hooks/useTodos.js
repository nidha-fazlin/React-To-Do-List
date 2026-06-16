import { useState, useEffect } from 'react'
import { saveTodosToLocalStorage, getTodosFromLocalStorage } from '../utils/localStorage'

export const useTodos = () => {
  const [todos, setTodos] = useState(() => getTodosFromLocalStorage())

  useEffect(() => {
    saveTodosToLocalStorage(todos)
  }, [todos])

  const addTodo = (title) => {
    const newTodo = {
      id: Date.now(),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    }
    setTodos([...todos, newTodo])
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const updateTodo = (id, updates) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, ...updates } : todo
    ))
  }

  const toggleComplete = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed))
  }

  const getTodoStats = () => {
    return {
      total: todos.length,
      completed: todos.filter(t => t.completed).length,
      pending: todos.filter(t => !t.completed).length,
    }
  }

  return {
    todos,
    addTodo,
    deleteTodo,
    updateTodo,
    toggleComplete,
    clearCompleted,
    getTodoStats,
  }
}
