export const saveTodosToLocalStorage = (todos) => {
  localStorage.setItem('todos', JSON.stringify(todos))
}

export const getTodosFromLocalStorage = () => {
  const todos = localStorage.getItem('todos')
  return todos ? JSON.parse(todos) : []
}

export const clearTodosFromLocalStorage = () => {
  localStorage.removeItem('todos')
}
