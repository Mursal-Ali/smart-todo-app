import TaskList from "../components/tasks/TaskList";
import Button from "../components/ui/Button";
import TaskFilter from "../components/tasks/TaskFilter";
import DashboardLayout from "../layouts/DashboardLayout";
import { Search } from "lucide-react";
import filterTasks from "../utils/filterTasks";
import useTask from "../hooks/useTask";
import { useState } from "react";

function Tasks({ onOpen, setEditTask, filter, setFilter }) {
  const [search, setSearch] = useState("");

  const { tasks } = useTask();

  const filteredTasks =
    filter === "All"
      ? tasks
      : tasks.filter((task) => task.status === filter.toLowerCase());

  const sortedTasks = filterTasks(filteredTasks, search);

  return (
    <DashboardLayout>
      <main className="min-h-screen p-6 bg-gray-100 dark:bg-gray-950 space-y-6">
        <header className="flex justify-between items-center p-6 shadow-lg bg-white dark:bg-gray-900 border border-gray-300 rounded-xl">
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-black dark:text-white">
              Tasks
            </h2>
            <p className="text-gray-500 dark:text-gray-400">
              Manage and track your tasks easily
            </p>
          </div>

          <span className="inline-block max-w-sm">
            <Button
              className="bg-blue-500 text-white hover:bg-blue-600 w-16"
              onClick={onOpen}
            >
              Add Task
            </Button>
          </span>
        </header>

        <div
          className="w-full px-4 py-2 rounded-xl border border-gray-500 flex gap-2 items-center 
        focus-within:ring-2 focus-within:ring-blue-500 text-black dark:text-white"
        >
          <Search size={18} className="text-gray-400" />

          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="search notes..."
            className="outline-none flex-1 bg-transparent"
          />
        </div>

        <TaskFilter filter={filter} setFilter={setFilter} />

        <TaskList
          setEditTask={setEditTask}
          onOpen={onOpen}
          filter={filter}
          sortedTasks={sortedTasks}
        />
      </main>
    </DashboardLayout>
  );
}
export default Tasks;
