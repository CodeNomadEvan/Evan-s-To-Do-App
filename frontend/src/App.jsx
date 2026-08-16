import { useEffect, useState } from "react";
import "./App.css";


const API_URL = "http://localhost:5000/api/todos";

function App() {
const [todos, setTodos] = useState([]);
const [text, setText] = useState("");

  
  useEffect(() => {
    fetch(API_URL)
    .then((response) => response.json())
    .then((data) => setTodos(data))
    .catch((error) => console.log("Error:", error));
  }, []);

  
  function addTodo(event) {
    event.preventDefault();

    if (!text.trim()) return;

    fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      },
      body: JSON.stringify({ text: text }),
    })
    .then((response) => response.json())
    .then((newTodo) => {
      setTodos([newTodo, ...todos]);
      setText("");
      })
      .catch((error) => console.log("Error:", error));
  }

 
  function toggleTodo(todo) {
    fetch(`${API_URL}/${todo.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ completed: !todo.completed }),
    })
    .then((response) => response.json())
    .then((updatedTodo) => {
      setTodos(
        todos.map((item) =>
        item.id === updatedTodo.id ? updatedTodo : item
          )
        );
      })
      .catch((error) => console.log("Error:", error));
  }


  function deleteTodo(id) {
    fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    })
    .then(() => {
      setTodos(todos.filter((todo) => todo.id !== id));
      })
    .catch((error) => console.log("Error:", error));
  }

  const completed = todos.filter((todo) => todo.completed).length;

  return (
    <main>
      <header>
       <h1>📝 Evan's To-Do App</h1>
      <p>
        Total Tasks: {todos.length} | Completed: {completed}
      </p>
      </header>

      <form onSubmit={addTodo}>
        <input
        type="text"
        placeholder="Write a task"
        value={text}
        onChange={(event) => setText(event.target.value)}
        />
        <button type="submit">Add Task</button>
      </form>

      {todos.length === 0 ? (
        <p>No tasks yet! 🎉 Add one above.</p>
      ) : (
        <ul>
      {todos.map((todo) => (
      <li key={todo.id}>
        <span
          style={{
          textDecoration: todo.completed ? "line-through" : "none",
                }}
              >
        {todo.text}
        </span>

      <div>
      <button onClick={() => toggleTodo(todo)}>
        {todo.completed ? "Undo" : "Done"}
          </button>
          <button onClick={() => deleteTodo(todo.id)}>Delete</button>
         </div>
      </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default App;
