import { useState } from "react";
import TodoForm from "./components/TodoForm/TodoForm";
import TodoList from "./components/TodoList/TodoList";
import './App.css'

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (text) => {
    if (text.trim() === "") return;

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text,
        done: false,
      },
    ]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  return (
    <div style={{ width: "400px", margin: "50px auto" }}>
      <h1>ToDo List</h1>

      <TodoForm addTodo={addTodo} />

      {todos.length === 0 ? (
        <p>ToDo Empty</p>
      ) : (
        <TodoList
          todos={todos}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
        />
      )}

    <video autoplay muted loop playsinline id="bg-video">
    <source src="C:\Users\is12151\Desktop\rabota\todo2\src\1.mp4" type="video/mp4"></source>
    </video>
    </div>
  );
}

export default App;
