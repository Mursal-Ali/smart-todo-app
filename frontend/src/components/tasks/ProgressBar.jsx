function ProgressBar({ tasks }) {
  const total = tasks.length;

  const completed = tasks.filter((task) => task.status === "completed").length;

  const percent = total === 0 ? 0 : (completed / total) * 100;

  return (
    <div className="my-6">
      <div className="flex justify-between items-center mb-1 text-gray-600 dark:text-gray-500">
        <span>Progress</span>
        <span>{Math.round(percent)}%</span>
      </div>

      <div className="w-full h-2 rounded-full bg-gray-300">
        <div
          className="h-full rounded-full bg-green-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
export default ProgressBar;
