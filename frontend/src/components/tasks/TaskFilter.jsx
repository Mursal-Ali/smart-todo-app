import Button from "../ui/Button";

function TaskFilter({ filter, setFilter }) {
  const filters = ["All", "Todo", "In-Progress", "Completed"];

  return (
    <div className="flex gap-3 justify-center items-center">
      {filters.map((item) => (
        <Button
          key={item}
          onClick={() => setFilter(item)}
          className={`border ${
            filter === item
              ? "bg-blue-500 text-white border-none"
              : "bg-white dark:bg-gray-800 text-black dark:text-white"
          }`}
        >
          {item}
        </Button>
      ))}
    </div>
  );
}
export default TaskFilter;
