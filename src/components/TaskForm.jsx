import { useState } from 'react'
import { FiPlus } from 'react-icons/fi'
import '../styles/TaskForm.css'

export const TaskForm = ({ onAddTask }) => {
  const [input, setInput] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (input.trim()) {
      onAddTask(input)
      setInput('')
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a new task..."
        className="task-input"
      />
      <button type="submit" className="add-button" title="Add task">
        <FiPlus size={20} />
      </button>
    </form>
  )
}
