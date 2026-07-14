function Button({
  type = "button",
  onClick,
  children,
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      {...props}
      className={`w-full px-4 py-2 rounded-lg cursor-pointer border-none transition ${className}`}
    >
      {children}
    </button>
  );
}
export default Button;
