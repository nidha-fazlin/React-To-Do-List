# React To-Do List Application

A modern, fully-featured to-do list application built with React and Vite. This application demonstrates best practices in React development including custom hooks, context API, component composition, and local storage persistence.

## Features

### Core Features ✨
- **📝 Add Tasks** - Easily add new tasks with the input field
- **✏️ Edit Tasks** - Click the edit button to modify task titles
- **🗑️ Delete Tasks** - Remove tasks you no longer need
- **✅ Mark as Completed** - Toggle task completion status with visual feedback

### Enhanced Features 🎨
- **🌓 Dark/Light Theme** - Switch between themes with persistent storage
- **💾 Local Storage** - Tasks are automatically saved to browser storage
- **📊 Task Statistics** - View total, completed, and pending task counts
- **📱 Responsive Design** - Works seamlessly on desktop and mobile devices

## Project Structure

```
src/
├── components/           # React components
│   ├── TaskForm.jsx     # Task input form
│   ├── TaskItem.jsx     # Individual task component
│   ├── TaskList.jsx     # Task list container
│   └── ThemeToggle.jsx  # Theme switcher
├── contexts/            # React Context
│   └── ThemeContext.jsx # Theme management
├── hooks/               # Custom React hooks
│   └── useTodos.js     # Todo state management
├── styles/              # CSS stylesheets
│   ├── index.css       # Global styles
│   ├── App.css         # App container styles
│   ├── TaskForm.css    # Form styles
│   ├── TaskItem.css    # Task item styles
│   ├── TaskList.css    # List styles
│   └── ThemeToggle.css # Theme toggle styles
├── utils/               # Utility functions
│   └── localStorage.js # Local storage helpers
├── App.jsx             # Main app component
└── main.jsx            # Entry point
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   The application will open in your browser at `http://localhost:3000`

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## Usage

### Adding Tasks
1. Type your task in the input field
2. Press Enter or click the add button (➕)
3. Task appears in the list below

### Editing Tasks
1. Click the edit button (✏️) on any task
2. Modify the text in the input field
3. Click save (✓) or cancel (✕)

### Completing Tasks
- Click the checkbox on the left of any task to toggle completion status
- Completed tasks appear with a strikethrough

### Deleting Tasks
- Click the delete button (🗑️) to remove a task permanently

### Theme Toggle
- Click the theme button in the header (🌙/☀️) to switch between light and dark modes
- Your preference is saved automatically

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Icons** - Icon library (FiIcons)
- **CSS 3** - Styling with CSS variables for theming
- **Local Storage API** - Data persistence

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Development

### Key Concepts Demonstrated

1. **Custom Hooks** - `useTodos` for state management
2. **Context API** - `ThemeContext` for theme management
3. **Component Composition** - Modular, reusable components
4. **Local Storage** - Persistent data storage
5. **CSS Variables** - Dynamic theming
6. **Responsive Design** - Mobile-first approach
7. **Accessibility** - Semantic HTML and ARIA labels

## Future Enhancements

- Task categories/tags
- Due dates and reminders
- Task prioritization
- Cloud sync (Firebase, etc.)
- Drag and drop reordering
- Task filtering and search
- Recurring tasks
- Export/Import functionality

## License

MIT License - feel free to use this project as a learning resource or starter template.

## Contributing

This is a demonstration project. Feel free to fork and modify for your own learning!
