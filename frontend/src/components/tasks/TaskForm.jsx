import { useEffect, useState } from "react";
import useTask from "../../hooks/useTask";
import toast from "react-hot-toast";
import Input from "../ui/Input";
import Button from "../ui/Button";

const initialForm = {
  title: "",
  description: "",
  status: "todo",
  priority: "medium",
  dueDate: "",
};

function TaskForm({ editTask, setEditTask, onClose }) {
  const [form, setForm] = useState(initialForm);

  const { addTask, updateTask } = useTask();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    if (editTask) {
      setForm({
        title: editTask.title,
        description: editTask.description,
        status: editTask.status,
        priority: editTask.priority,
        dueDate: editTask.dueDate ? editTask.dueDate.split("T")[0] : "",
      });
    }
  }, [editTask]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.description) {
      return;
    }

    try {
      if (editTask) {
        await updateTask(editTask._id, form);
        toast.success("Task updated successfully");
        setEditTask(null);
      } else {
        await addTask(form);
        toast.success("Task added successfully");
      }
      setForm(initialForm);
      onClose();
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Task Title"
        label="Title"
      />

      <div className="flex flex-col gap-2">
        <label htmlFor="description" className="text-black dark:text-white">
          Description
        </label>
        <textarea
          id="description"
          rows={4}
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Task description"
          className="border border-gray-300 text-black dark:text-white rounded-xl px-3 outline-none focus:ring-2 focus:ring-blue-500 dark:ring-blue-300"
        />
      </div>

      <select
        value={form.status}
        name="status"
        onChange={handleChange}
        className="border border-gray-300 rounded-xl p-3 block bg-white dark:bg-gray-900 text-black dark:text-white outline-none focus:ring-2 focus:ring-blue-500 dark:ring-blue-300"
      >
        <option value="todo">Todo</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>

      <select
        value={form.priority}
        name="priority"
        onChange={handleChange}
        className="border border-gray-300 rounded-xl p-3 block bg-white dark:bg-gray-900 text-black dark:text-white focus:ring-2 focus:ring-blue-500 dark:ring-blue-300"
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <Input
        type="date"
        name="dueDate"
        value={form.dueDate}
        onChange={handleChange}
      />

      <div className="flex gap-3">
        <Button
          type="button"
          className="bg-red-500 text-white hover:bg-red-600"
          onClick={onClose}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          className="bg-blue-500 text-white hover:bg-blue-600"
        >
          {editTask ? "Update Task" : "Add Task"}
        </Button>
      </div>
    </form>
  );
}
export default TaskForm;
