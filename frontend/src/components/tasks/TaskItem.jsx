import Card from "../ui/Card";
import formatDate from "../../utils/formatDate";
import useTask from "../../hooks/useTask";
import { Edit, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

function TaskItem({ task, setEditTask, onOpen }) {
  const { deleteTask } = useTask();

  return (
    <Card>
      <div className="flex flex-col gap-3">
        <span className="flex gap-3">
          <h3 className="text-xl font-medium text-black dark:text-white">{task.title}</h3>

          <span className="bg-yellow-100 opacity-80 p-2 rounded-xl">{task.status}</span>

          <span className="bg-red-100 opacity-80 p-2 rounded-xl">{task.priority}</span>
        </span>
        <p className="text-gray-500 dark:text-gray-400">{task.description}</p>

        <p className="text-gray-500 dark:text-gray-400 text-sm">{formatDate(task.createdAt)}</p>

        <p className="text-gray-500 dark:text-gray-400 text-sm">{formatDate(task.dueDate, "due")}</p>
      </div>

      <div className="flex gap-3 justify-end">
        <button
          className="text-red-600"
          onClick={async () => {
            await deleteTask(task._id);
            toast.success("Task deleted successfully!");
          }}
        >
          <Trash2 size={18} />
        </button>

        <button
          className="text-blue-600 dark:text-blue-500"
          onClick={() => {
            setEditTask(task);
            onOpen();
          }}
        >
          <Edit size={18} />
        </button>
      </div>
    </Card>
  );
}
export default TaskItem;
