function AuthLayout({ children }) {
  return (
    <div className="flex justify-center items-center bg-gray-100 dark:bg-gray-950 min-h-screen">
      <div className="bg-white dark:bg-gray-900 dark:border border-gray-500 p-6 w-100 max-w-md shadow-lg rounded-xl">{children}</div>
    </div>
  );
}
export default AuthLayout;
