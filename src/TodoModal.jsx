
import { useState } from "react";
import "./TodoModal.css";

function TodoModal({ todo, onClose, onSave }) {
  const [title, setTitle] = useState(todo?.title || "");
  const [description, setDescription] = useState(
    todo?.description || ""
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Todo title is required!");
      return;
    }

    onSave({
      title: title.trim(),
      description: description.trim(),
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2>{todo ? "Edit Todo" : "Add New Todo"}</h2>

          <button
            type="button"
            className="close-btn"
            onClick={onClose}
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label htmlFor="todo-title">Title</label>

              <input
                id="todo-title"
                type="text"
                placeholder="Enter todo title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                autoFocus
              />
            </div>

            <div className="form-group">
              <label htmlFor="todo-description">
                Description
              </label>

              <textarea
                id="todo-description"
                rows="4"
                placeholder="Enter todo description"
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
              />
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn btn-primary"
            >
              {todo ? "Update Todo" : "Save Todo"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TodoModal;
