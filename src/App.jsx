
import { useEffect, useState } from "react";
import TodoModal from "./TodoModal";
import "./App.css";

const STORAGE_KEY = "react-crud-todos";

function getStoredTodos() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Error loading todos:", error);
    return [];
  }
}

function App() {
  const [todos, setTodos] = useState(getStoredTodos);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState(null);

  const [search, setSearch] = useState("");

  // Save todos to localStorage
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(todos)
    );
  }, [todos]);

  // Open modal for adding
  const handleAdd = () => {
    setSelectedTodo(null);
    setIsModalOpen(true);
  };

  // CREATE / UPDATE
  const handleSave = (formData) => {
    if (selectedTodo) {
      // Update existing todo
      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === selectedTodo.id
            ? { ...todo, ...formData }
            : todo
        )
      );
    } else {
      // Create new todo
      const newTodo = {
        id: crypto.randomUUID(),
        ...formData,
        completed: false,
        createdAt: new Date().toISOString(),
      };

      setTodos((prev) => [...prev, newTodo]);
    }

    setIsModalOpen(false);
    setSelectedTodo(null);
  };

  // Open modal for editing
  const handleEdit = (todo) => {
    setSelectedTodo(todo);
    setIsModalOpen(true);
  };

  // DELETE
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this todo?"
    );

    if (!confirmed) return;

    setTodos((prev) =>
      prev.filter((todo) => todo.id !== id)
    );
  };

  // Toggle status
  const handleToggleStatus = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Search todos
  const filteredTodos = todos.filter((todo) => {
    const query = search.toLowerCase();

    return (
      todo.title.toLowerCase().includes(query) ||
      (todo.description || "").toLowerCase().includes(query)
    );
  });

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedTodo(null);
  };

  return (
    <div className="app">
      <div className="container">

        {/* HEADER */}
        <header className="page-header">
          <div>
            <h1>Todo Management</h1>
            <p>Manage your daily tasks efficiently.</p>
          </div>

          <button
            className="btn btn-primary"
            onClick={handleAdd}
          >
            + Add Todo
          </button>
        </header>

        {/* SEARCH */}
        <div className="toolbar">
          <input
            type="text"
            placeholder="Search todos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <span>{filteredTodos.length} records found</span>
        </div>

        {/* TABLE */}
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Description</th>
                <th>Status</th>
                <th>Created At</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredTodos.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty-row">
                    No todos found.
                  </td>
                </tr>
              ) : (
                filteredTodos.map((todo, index) => (
                  <tr key={todo.id}>
                    <td>{index + 1}</td>

                    <td className="todo-title">
                      {todo.title}
                    </td>

                    <td>
                      {todo.description || "-"}
                    </td>

                    <td>
                      <span
                        className={
                          todo.completed
                            ? "status completed"
                            : "status pending"
                        }
                      >
                        {todo.completed
                          ? "Completed"
                          : "Pending"}
                      </span>
                    </td>

                    <td>
                      {new Date(
                        todo.createdAt
                      ).toLocaleDateString()}
                    </td>

                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() =>
                            handleToggleStatus(todo.id)
                          }
                        >
                          {todo.completed
                            ? "Undo"
                            : "Complete"}
                        </button>

                        <button
                          className="btn btn-warning btn-sm"
                          onClick={() => handleEdit(todo)}
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() =>
                            handleDelete(todo.id)
                          }
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* ADD / EDIT MODAL */}
        {isModalOpen && (
          <TodoModal
            todo={selectedTodo}
            onClose={closeModal}
            onSave={handleSave}
          />
        )}

      </div>
    </div>
  );
}

export default App;
