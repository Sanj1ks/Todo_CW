function TodoItem({ todo, deleteTodo, toggleTodo }) {
    return (
      <li>
        <span
          onClick={() => toggleTodo(todo.id)}
          style={{
            textDecoration: todo.done ? "line-through" : "none",
            cursor: "pointer",
            marginRight: "10px",
          }}
        >
          {todo.text}
        </span>
  
        <button onClick={() => deleteTodo(todo.id)}>X</button>
      </li>
    );
  }
  
  export default TodoItem;
  