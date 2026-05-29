import { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
  // Todo State
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  // Trash State
  const [trash, setTrash] = useState([]);

  // Input Ref
  const inputRef = useRef(null);

  // Load Todos from localStorage
  useEffect(() => {
    const storedTodos = JSON.parse(localStorage.getItem("todos"));

    if (storedTodos) {
      setTodos(storedTodos);
    }

    const storedTrash = JSON.parse(localStorage.getItem("trash"));

    if (storedTrash) {
      setTrash(storedTrash);
    }
  }, []);

  // Save Todos
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Save Trash
  useEffect(() => {
    localStorage.setItem("trash", JSON.stringify(trash));
  }, [trash]);

  // Auto delete trash after 3 days
  useEffect(() => {
    const threeDays = 3 * 24 * 60 * 60 * 1000;

    const filteredTrash = trash.filter(
      (item) => Date.now() - item.deletedAt < threeDays
    );
  if (filteredTrash.length !== trash.length) {
    setTrash(filteredTrash);
  }
  }, [trash]);

  // Add Todo
  const addTodo = () => {
    if (task.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTodos([...todos, newTodo]);

    setTask("");

    // Focus Input
    inputRef.current.focus();
  };

  // Delete Todo
  const deleteTodo = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete?"
    );

    if (confirmDelete) {
      const deletedItem = todos.find(
        (todo) => todo.id === id
      );

      // Add deleted time
      const itemWithDate = {
        ...deletedItem,
        deletedAt: Date.now(),
      };

      // Add to trash
      setTrash([...trash, itemWithDate]);

      // Remove from todos
      const updatedTodos = todos.filter(
        (todo) => todo.id !== id
      );

      setTodos(updatedTodos);
    }
  };

  // Toggle Complete
  const toggleTodo = (id) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    );

    setTodos(updatedTodos);
  };

  // Restore Todo
  const restoreTodo = (id) => {
    const restoredItem = trash.find(
      (item) => item.id === id
    );

    const updatedItem = {
      id: restoredItem.id,
      text: restoredItem.text,
      completed: restoredItem.completed,
    };

    setTodos([...todos, updatedItem]);

    const updatedTrash = trash.filter(
      (item) => item.id !== id
    );

    setTrash(updatedTrash);
  };

  return (
    <div className="container">
      <h1>Todo Application</h1>

      {/* Input Section */}
      <div className="input-section">
        <input
          ref={inputRef}
          type="text"
          placeholder="Enter Todo"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTodo}>Add</button>
      </div>

      {/* Todo List */}
      <h2>My Todos</h2>

      {todos.length === 0 ? (
        <p className="empty">No Todos Available</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <span
                className={
                  todo.completed ? "completed" : ""
                }
              >
                {todo.text}
              </span>

              <div>
                <button
                  onClick={() =>
                    toggleTodo(todo.id)
                  }
                >
                  {todo.completed
                    ? "Undo"
                    : "Complete"}
                </button>

                <button
                  className="delete"
                  onClick={() =>
                    deleteTodo(todo.id)
                  }
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Trash Section */}
      <h2>Trash</h2>

      {trash.length === 0 ? (
        <p className="empty">
          Trash is Empty
        </p>
      ) : (
        <ul>
          {trash.map((item) => (
            <li key={item.id}>
              <span>{item.text}</span>

              <button
                className="restore"
                onClick={() =>
                  restoreTodo(item.id)
                }
              >
                Restore
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;