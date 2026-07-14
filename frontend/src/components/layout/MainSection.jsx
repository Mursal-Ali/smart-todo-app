import useTask from "../../hooks/useTask";
import useAuth from "../../hooks/useAuth";
import TaskItem from "../tasks/TaskItem";
import ProgressBar from "../tasks/ProgressBar";
import Button from "../ui/Button";
import { Link } from "react-router-dom";

function MainSection({ onOpen, setEditTask }) {
  const { tasks } = useTask();

  const { user } = useAuth();

  const total = tasks.length;
  const completed = tasks.filter((task) => task.status === "completed").length;
  const pending = total - completed;

  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 3);

  return (
    <main className="bg-gray-100 dark:bg-gray-950 p-6 min-h-screen space-y-6">
      <header className="flex justify-between items-center p-6 shadow-lg bg-white dark:bg-gray-900 rounded-xl border border-gray-300">
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-bold text-black dark:text-white">
            Dashboard
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Welcome back, {user?.name?.split(" ")[0]}
          </p>
        </div>

        <span className="flex gap-3">
          <Link
            to="/tasks"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-gray-300 bg-white dark:bg-gray-300 text-gray-700 whitespace-nowrap font-medium shadow-md hover:bg-gray-50 transition"
          >
            View Tasks
          </Link>

          <Button
            className="bg-blue-600 text-white font-medium shadow-md hover:bg-blue-700 transition"
            onClick={onOpen}
          >
            Add Task
          </Button>
        </span>
      </header>

      {/* Task summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-3 bg-white dark:bg-gray-900 shadow-xl rounded-lg p-4 dark:border border-gray-500">
          <h4 className="text-gray-500 dark:text-gray-400">Total Tasks</h4>
          <p className="text-2xl font-bold text-black dark:text-white">
            {total}
          </p>
        </div>

        <div className="space-y-3 bg-white dark:bg-gray-900 shadow-xl rounded-lg p-4 dark:border border-gray-500">
          <h4 className="text-gray-500 dark:text-gray-400">Completed</h4>
          <p className="text-2xl font-bold text-green-500">{completed}</p>
        </div>

        <div className="space-y-3 bg-white dark:bg-gray-900 shadow-xl rounded-lg p-4 dark:border border-gray-500">
          <h4 className="text-gray-500 dark:text-gray-400">Pending</h4>
          <p className="text-2xl font-bold text-red-500">{pending}</p>
        </div>
      </div>

      <ProgressBar tasks={tasks} />

      <>
        <span className="flex justify-between items-center text-sm mb-2 px-2">
          <p className="text-gray-600 dark:text-gray-500">Recently Added</p>
          <Link to="/tasks" className="text-blue-500">
            View All
          </Link>
        </span>
        <div className="space-y-4 bg-white dark:bg-gray-950 p-6 rounded-xl dark:border border-gray-600">
          {recentTasks.length > 0 ? (
            recentTasks.map((task) => (
              <TaskItem
                key={task._id}
                task={task}
                setEditTask={setEditTask}
                onOpen={onOpen}
              />
            ))
          ) : (
            <p className="text-gray-500 dark:text-gray-400">No tasks yet</p>
          )}
        </div>
      </>
    </main>
  );
}
export default MainSection;
