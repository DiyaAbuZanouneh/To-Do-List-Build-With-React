import { Link } from 'react-router'
import TodoList from '../components/TodoList.jsx'
import AddTodo from '../components/AddTodo.jsx'


function TodoListPage({ todos, onAddTodo }) {
  return (
    <div>
      <h1>Todo List</h1>
      <AddTodo onAddTodo={onAddTodo} />
      <TodoList todos={todos} />
      <Link to="/">Back to Home</Link>
    </div>
  )
}

export default TodoListPage