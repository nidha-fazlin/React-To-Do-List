import { useTodos } from './hooks/useTodos'
import { ThemeProvider } from './contexts/ThemeContext'
import { TaskForm } from './components/TaskForm'
import { TaskList } from './components/TaskList'
import { ThemeToggle } from './components/ThemeToggle'
import './styles/App.css'

const AppContent = () => {
  const { todos, addTodo, deleteTodo, updateTodo, toggleComplete, getTodoStats } = useTodos()
  const stats = getTodoStats()

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1>📝 My To-Do List</h1>
          <ThemeToggle />
        </div>
      </header>

      <main className="app-main">
        <TaskForm onAddTask={addTodo} />

        <div className="stats">
          <div className="stat-item">
            <span className="stat-label">Total:</span>
            <span className="stat-value">{stats.total}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Completed:</span>
            <span className="stat-value completed">{stats.completed}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Pending:</span>
            <span className="stat-value pending">{stats.pending}</span>
          </div>
        </div>

        <TaskList
          tasks={todos}
          onToggle={toggleComplete}
          onDelete={deleteTodo}
          onUpdate={updateTodo}
        />
      </main>
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}

export default App
