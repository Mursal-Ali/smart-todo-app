import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import Button from "../components/ui/Button";
import useTheme from "../hooks/useTheme";
import useAuth from "../hooks/useAuth";
import DashboardLayout from "../layouts/DashboardLayout";

function Settings() {
  const { theme, toggleTheme } = useTheme();
  const { logoutState } = useAuth();

  const handleLogout = () => {
    logoutState();
    toast.success("Logged out successfully");
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen p-6 bg-gray-100 dark:bg-gray-950">
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 dark:border border-gray-500 space-y-8">
          {/* Header */}
          <div>
            <h2 className="text-2xl font-bold text-black dark:text-white">
              Settings
            </h2>

            <p className="text-gray-500 dark:text-gray-400 mt-2">
              Manage your application preferences
            </p>
          </div>

          {/* Appearance */}
          <section className="space-y-4">
            <h3 className="font-semibold text-lg text-black dark:text-white">
              Appearance
            </h3>

            <div className="flex justify-between items-center p-4 rounded-xl border border-gray-300 dark:border-gray-700">
              <div>
                <p className="font-medium text-black dark:text-white">Theme</p>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Current mode: {theme}
                </p>
              </div>

              <Button
                className="bg-black dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-100 w-auto"
                onClick={toggleTheme}
              >
                {theme === "light" ? "Enable Dark Mode" : "Enable Light Mode"}
              </Button>
            </div>
          </section>

          {/* Account */}
          <section className="space-y-4">
            <h3 className="font-semibold text-lg text-black dark:text-white">
              Account
            </h3>

            <div className="flex justify-between items-center p-4 rounded-xl border border-gray-300 dark:border-gray-700">
              <div>
                <p className="font-medium text-black dark:text-white">
                  Profile
                </p>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Manage your personal information
                </p>
              </div>

              <Link to="/profile">
                <Button className="bg-blue-500 text-white hover:bg-blue-600 w-auto">
                  View Profile
                </Button>
              </Link>
            </div>

            <div className="flex justify-between items-center p-4 rounded-xl border border-gray-300 dark:border-gray-700">
              <div>
                <p className="font-medium text-black dark:text-white">Logout</p>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Sign out from your account
                </p>
              </div>

              <Button
                className="bg-red-500 text-white hover:bg-red-600 w-auto"
                onClick={handleLogout}
              >
                Logout
              </Button>
            </div>
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Settings;
