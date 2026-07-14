import TaskForm from "./TaskForm";

function TaskModal({ showModal, onClose, editTask, setEditTask }) {
  if (!showModal) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white dark:bg-gray-900 dark:border border-gray-500 shadow-lg rounded-xl p-6 w-120 max-h-[80vh] overflow-y-auto">
        <h2 className="text-black dark:text-white font-bold text-2xl text-center mb-4">
          {editTask ? "Update Task" : "Add Task"}
        </h2>

        <TaskForm
          editTask={editTask}
          setEditTask={setEditTask}
          onClose={onClose}
        />
      </div>
    </div>
  );
}
export default TaskModal;
