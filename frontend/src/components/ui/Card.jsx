function Card({ children, className = "" }) {
  return (
    <div
      className={`bg-white dark:bg-gray-900 border border-gray-400 w-full rounded-xl p-4 shadow-md hover:shadow-xl flex justify-between ${className}`}
    >
      {children}
    </div>
  );
}
export default Card;
