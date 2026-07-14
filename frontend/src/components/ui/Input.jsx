function Input({
  type = "text",
  name,
  value,
  onChange,
  className,
  error,
  label,
  success,
  ...props
}) {
  return (
    <div className="space-y-2">
      {label && <p className="text-black dark:text-white">{label}</p>}
      
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        {...props}
        className={`w-full px-4 py-2 rounded-xl outline-none border focus:ring-2 text-black dark:text-white ${
          error
            ? "border-red-500 focus:ring-red-500"
            : success
              ? "border-green-500 focus:ring-green-500"
              : "border-gray-300 focus:ring-blue-500 dark:ring-blue-300"
        } ${className}`}
      ></input>

      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
}
export default Input;
