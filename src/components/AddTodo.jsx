import { useState } from 'react'

function AddTodo({ onAddTodo }) {
  const [text, setText] = useState('')

    function handleSubmit(e) {
    e.preventDefault()
    if (text.trim() === '') return
    onAddTodo(text.trim())
    setText('')
  }

    return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter a new task"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  )
}

export default AddTodo