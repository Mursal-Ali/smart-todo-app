import Button from "../components/ui/Button";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 flex justify-center items-center">
      <div className="flex flex-col items-center gap-4 w-120 p-6 bg-white dark:bg-gray-900 dark:border border-gray-500 shadow-lg rounded-xl">
        <h2 className="text-black dark:text-white font-bold text-4xl">404</h2>
        <p className="text-gray-600 dark:text-gray-400">Page not found!</p>

        <Link to="/">
          <Button className="bg-red-500 text-white hover:bg-red-600 max-w-sm">
            Go Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
export default NotFound;
