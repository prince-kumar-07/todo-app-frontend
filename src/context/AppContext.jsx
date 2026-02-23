import { createContext, useState } from "react";
import { toast } from "react-toastify";
import { apiCall } from "../API/api";
import { useNavigate } from "react-router-dom";

export const AppContext = createContext();

function AppContextProvider({ children }) {

  const [apiData, setApiData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("");
  const [user, setUser] = useState("")
  const navigate = useNavigate()


  const randomColor = () => `hsl(${Math.floor(Math.random() * 360)}, 70%, 85%)`;

  function formateDate(cardData) {
    return `${new Date(cardData).toLocaleDateString()} ${new Date(cardData).toLocaleTimeString()}`;
  }


async function login(formData) {
  try {
    setLoading(true);
    setLoadingMessage("Loging...")

    const result = await apiCall({
      method: "POST",
      url: "/login",
      data: formData,
    });

    // console.log(result.token)

    localStorage.setItem("token", JSON.stringify(result.token));
    localStorage.setItem("user", JSON.stringify(result.user));
    setUser(result.user)

    toast.success("Login successful");
    navigate("/todos")
    

    return result;

  } catch (error) {
    toast.error(error.message || "Login failed");
  } finally {
    setLoading(false);
      setLoadingMessage("")
  }
}


async function signup(formData) {

  console.log(formData)

  try {
    setLoading(true);
    setLoadingMessage("Singup...")

    const result = await apiCall({
      method: "POST",
      url: "/signup",
      data: formData,
    });
      console.log(result)
    toast.success("Account created successfully");

    return;

  } catch (error) {
    toast.error(error.message || "Signup failed");
  } finally {
    setLoading(false);
    setLoadingMessage("")
  }
}

 async function fetchAllTodoList() {
  const token = JSON.parse(localStorage.getItem("token"));
  const data = {token}
  try {
    setLoading(true);

    const result = await apiCall({
      method: "POST",
      url: "/getAllTodos",
      data
    });

    setApiData(result.data);

  } catch (error) {
    toast.error(error.message || "Failed to fetch todos");
  } finally {
    setLoading(false);
  }
}



  async function deleteTask(task_id) {
     const token = JSON.parse(localStorage.getItem("token"));
     const data = {token, id:task_id}
     console.log(data)
  try {
    setLoading(true);

    await apiCall({
      method: "DELETE",
      url: '/deleteTodo',
      data
    });

    toast.success("Task deleted successfully");

    await fetchAllTodoList();

  } catch (error) {
    toast.error(error.message || "Failed to delete task");
  } finally {
    setLoading(false);
  }
}

  async function addTask(title, description, taskStatus) {
     const token = JSON.parse(localStorage.getItem("token"));
     const data = {
      token,
       title,
        description,
        status: taskStatus,
     }
  try {
    setLoading(true);

      await apiCall({
      method: "POST",
      url: "/createTodo",
      data
    });

    toast.success("Task added successfully");

    await fetchAllTodoList();

  } catch (error) {
    toast.error(error.message || "Failed to add task");
  } finally {
    setLoading(false);
  }
}

  async function updateTask(title, description, taskStatus, task_id) {
    const token = JSON.parse(localStorage.getItem("token"));
    const data = { title, description, status:taskStatus, id:task_id, token}

  try {
    setLoading(true);

     await apiCall({
      method: "PUT",
      url: '/updateTodo',
      data
    });

    toast.success("Task updated successfully");

    // Refresh list
    await fetchAllTodoList();

  } catch (error) {
    toast.error(error.message || "Failed to update task");
  } finally {
    setLoading(false);
  }
}

  const value = {
    apiData,
    setApiData,
    fetchAllTodoList,
    randomColor,
    formateDate,
    deleteTask,
    addTask,
    updateTask,
    showModal,
    setShowModal,
    login,
    signup,
    loading,
    setLoading,
    loadingMessage,
    setLoadingMessage,
    user,
    setUser
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export default AppContextProvider;
