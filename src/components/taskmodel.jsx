import { useEffect, useState } from "react";
import "./taskmodel.css";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function TaskModal({ isOpen, mode, task, onClose }) {
  const { addTask, updateTask, deleteTask, setShowModal } =
    useContext(AppContext);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [heading, setHeading] = useState("");
  const [actionBtn, setActionButton] = useState("");
  const [inputDisabled, setInputDisabled] = useState(false);
  const [taskStatus, setTaskStatus] = useState("Created");

  function handleClick(mode) {
    if (mode.mode === "edit" && task) {
      updateTask(title, description, taskStatus, task._id);
    } else if (mode.mode === "delete" && task) {
      deleteTask(task._id);
    } else {
      addTask(title, description, taskStatus);
    }
    setShowModal(false);
  }

  useEffect(() => {

    if (mode === "edit" && task) {
      setTaskStatus(task.status);
      setTitle(task.title);
      setDescription(task.description);
      setActionButton("Update");
      setHeading("Edit Task");
      setInputDisabled(false);
    } else if (mode === "delete" && task) {
      setTaskStatus(task.status);
      setTitle(task.title);
      setDescription(task.description);
      setActionButton("Delete");
      setHeading("Delete Task");
      setInputDisabled(true);
    } else {
      setTitle("");
      setDescription("");
      setActionButton("Add");
      setHeading("Add Task");
      setInputDisabled(false);
    }
  }, [mode, task]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2 className="add-task-title">{heading}</h2>

        <input
          disabled={inputDisabled}
          className="input-title"
          type="text"
          placeholder="Title"
          value={title}
          maxLength={50}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          disabled={inputDisabled}
          className="input-description"
          placeholder="Description"
          value={description}
          maxLength={50}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label className="input-label"> Task Status</label>
        <select
          className="input-status"
          disabled={inputDisabled}
          value={taskStatus}
          onChange={(e) => setTaskStatus(e.target.value)}
        >
          <option value="created">Created</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <div className="modal-actions">
          <button className="cancel-btn"
           onClick={() => handleClick({ mode })}
           >
              {actionBtn}
          </button>

          <button
           className="add-task"
            onClick={onClose}
           >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskModal;
