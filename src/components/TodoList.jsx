import TodoItem from './TodoItem.jsx'

function TodoList({ todos }) {
  if (todos.length === 0) {
    return <p>No tasks yet.</p>
  }

  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  )
}

export default TodoList