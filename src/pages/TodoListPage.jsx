import { Link } from 'react-router'
import TodoList from '../components/TodoList.jsx'


function TodoListPage({ todos }) {
  return (
    <div>
      <h1>Todo List</h1>
      <TodoList todos={todos} />
      <Link to="/">Back to Home</Link>
    </div>
  )
}

export default TodoListPage