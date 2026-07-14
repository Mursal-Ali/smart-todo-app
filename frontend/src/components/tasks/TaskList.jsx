import TaskItem from "./TaskItem";

function TaskList({ setEditTask, onOpen, sortedTasks }) {
  if (sortedTasks.length === 0) {
    return <p className="text-red-500 text-center">No task found!</p>;
  }

  return (
    <div className="grid grid-col-1 gap-4">
      {sortedTasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          setEditTask={setEditTask}
          onOpen={onOpen}
        />
      ))}
    </div>
  );
}
export default TaskList;
