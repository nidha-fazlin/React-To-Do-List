import { useState } from 'react'
import { FiCheck, FiTrash2, FiEdit2, FiX } from 'react-icons/fi'
import '../styles/TaskItem.css'

export const TaskItem = ({ task, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(task.title)

  const handleUpdate = () => {
    if (editValue.trim()) {
      onUpdate(task.id, { title: editValue })
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setEditValue(task.title)
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <div className="task-item editing">
        <input
          type="text"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          className="edit-input"
          autoFocus
        />
        <div className="edit-actions">
          <button
            onClick={handleUpdate}
            className="save-btn"
            title="Save"
          >
            <FiCheck size={18} />
          </button>
          <button
            onClick={handleCancel}
            className="cancel-btn"
            title="Cancel"
          >
            <FiX size={18} />
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <button
        className="checkbox"
        onClick={() => onToggle(task.id)}
        title={task.completed ? 'Mark as pending' : 'Mark as completed'}
      >
        {task.completed && <FiCheck size={18} />}
      </button>
      <span className="task-text">{task.title}</span>
      <div className="task-actions">
        <button
          onClick={() => setIsEditing(true)}
          className="edit-btn"
          title="Edit task"
        >
          <FiEdit2 size={18} />
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="delete-btn"
          title="Delete task"
        >
          <FiTrash2 size={18} />
        </button>
      </div>
    </div>
  )
}
