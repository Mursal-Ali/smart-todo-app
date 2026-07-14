import { navItems } from "../../data/navItems";
import useAuth from "../../hooks/useAuth";
import Button from "../ui/Button";
import { LogOut } from "lucide-react";
import { NavLink } from "react-router-dom";

function Sidebar() {
  const { logoutState } = useAuth();

  return (
    <aside className="fixed top-0 left-0 bg-white dark:bg-gray-900 shadow-lg p-4 w-64 h-screen hidden md:flex flex-col">
      <div className="flex flex-col gap-2">
        {/* Main */}
        <h3 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase">Main</h3>

        {/* Navigation */}
        <div className="space-y-4 px-2">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex gap-2 items-center p-3 rounded-lg hover:bg-gray-100 transition font-medium ${
                    isActive ? "bg-purple-100 text-purple-600" : "text-gray-500 dark:text-gray-400 dark:hover:bg-gray-600"
                  }`
                }
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </div>
      </div>

      <div className="mt-auto">
        {/* Account */}
        <h3 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase">
          Account
        </h3>

        <Button
          className="text-red-500 font-medium px-2 flex items-center gap-2 hover:bg-red-100"
          onClick={logoutState}
        >
          <LogOut size={18} />
          <span>Logout</span>
        </Button>
      </div>
    </aside>
  );
}
export default Sidebar;
