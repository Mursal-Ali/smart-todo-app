import { useState, useEffect, createContext } from "react";
import api from "../axios/api";
import useAuth from "../hooks/useAuth";

const TaskContext = createContext();
export { TaskContext };

function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);

  const { user } = useAuth();
  // get all tasks
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await api.get("/tasks");

        setTasks(res.data);
      } catch (error) {
        console.log(error.response?.data);
      }
    };
    fetchTasks();
  }, [user]);

  // add task
  const addTask = async (taskData) => {
    try {
      const res = await api.post("/tasks", taskData);

      setTasks((prev) => [res.data.task, ...prev]);
    } catch (error) {
      console.log(error.response?.data);
    }
  };

  // update task
  const updateTask = async (id, updatedTask) => {
    try {
      const res = await api.patch(`/tasks/${id}`, updatedTask);

      setTasks((prev) =>
        prev.map((task) => (task._id === id ? res.data.task : task)),
      );
    } catch (error) {
      console.log(error.response?.data);
    }
  };

  // delete task
  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);

      setTasks((prev) => prev.filter((task) => task._id !== id));
    } catch (error) {
      console.log(error.response?.data);
    }
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, updateTask, deleteTask }}>
      {children}
    </TaskContext.Provider>
  );
}
export default TaskProvider;
