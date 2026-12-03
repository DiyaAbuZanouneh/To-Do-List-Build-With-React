import { Link } from 'react-router'

function HomePage() {
  return (
    <div>
      <h1>Welcome to My Todo App</h1>
      <p>Organize your tasks easily.</p>
      <Link to="/todos">Go to Todo List</Link>
    </div>
  )
}

export default HomePage