import { useState } from 'react'
import { Routes, Route } from 'react-router'
import HomePage from './pages/HomePage.jsx'
import TodoListPage from './pages/TodoListPage.jsx'
import './App.css'

function App() {

    const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build a Todo App', completed: false },
  ])

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/todos" element={<TodoListPage todos={todos} />} />
    </Routes>
  )
}

export default App
