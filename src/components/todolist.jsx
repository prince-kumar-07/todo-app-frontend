import "./todolist.css";
import Card from "../components/card";
import { useEffect, useMemo, useState } from "react";
import TaskModal from "../components/taskmodel";
import { AppContext } from "../context/AppContext";
import { useContext } from "react";

function TodoList() {
  const { apiData, 
          randomColor, 
          showModal, 
          setShowModal, 
          fetchAllTodoList } = useContext(AppContext);

  const [mode, setMode] = useState("add");
  const [selectedTask, setSelectedTask] = useState(null);
  const colors = useMemo(() => apiData.map(() => randomColor()), [apiData]);

  function showEditWindow(clcickType, taskData, showmodelflag) {
    setMode(clcickType);
    setSelectedTask(taskData);
    setShowModal(showmodelflag);
  }

  useEffect(() => {
      fetchAllTodoList()
  }, [])



  return (
    <div className="list-conatiner-div">
      <div className="newbtn-div card add-card"
      onClick={() => {
            showEditWindow("add", null, true);
          }}
      >
        <button
          className="add-new-task-btn"
          
        >
          + Add New Task
        </button>
      </div>

      {apiData.map((cardData, index) => (
        <Card
          key={cardData._id}
          cardData={cardData}
          showEditWindow={showEditWindow}
          style={{ "--bg-color": colors[index] }}
        />
      ))}

      <TaskModal
        isOpen={showModal}
        mode={mode}
        task={selectedTask}
        onClose={() => setShowModal(false)}
      />
    </div>
  );
}

export default TodoList;
