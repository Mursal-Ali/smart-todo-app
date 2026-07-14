import useAuth from "../../hooks/useAuth";
import { navItems } from "../../data/navItems";
import { useState } from "react";
import { LogOut, Menu, X, Sun, Moon } from "lucide-react";
import { NavLink } from "react-router-dom";
import Button from "../ui/Button";
import useTheme from "../../hooks/useTheme";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { user, logoutState } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky w-full top-0 z-40">
      <nav className="bg-white dark:bg-gray-900 shadow-lg p-6 flex justify-between items-center">
        <button
          className="text-black dark:text-white md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <Menu size={28} />
        </button>

        {isMenuOpen && (
          <aside className="fixed top-0 left-0 bg-white dark:bg-gray-900 p-4 flex md:hidden h-screen w-64 flex-col">
            <button
              className="flex justify-end md:hidden text-gray-500 hover:text-black dark:hover:text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              <X size={28} />
            </button>

            <h3 className="text-gray-500 text-sm uppercase font-medium mb-2 px-2">
              Main
            </h3>

            <div className="space-y-4">
              {navItems.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.id}
                    to={item.path}
                    className={({ isActive }) =>
                      `flex gap-3 items-center py-2 px-4 rounded-lg ${
                        isActive
                          ? "text-purple-600 bg-purple-100"
                          : "text-gray-400 hover:bg-gray-800"
                      }`
                    }
                  >
                    <Icon size={18} />
                    <span>{item.name}</span>
                  </NavLink>
                );
              })}
            </div>

            <div className="mt-auto">
              <h3 className="text-sm text-gray-500 font-medium uppercase px-2">
                Account
              </h3>

              <Button
                onClick={logoutState}
                className="flex gap-3 items-center text-red-600 hover:bg-red-100"
              >
                <LogOut size={18} />
                <span>Logout</span>
              </Button>
            </div>
          </aside>
        )}
        <h2 className="text-purple-600 font-bold text-2xl">Smart Todo</h2>

        <div className="flex gap-2 items-center">
          <button
            title={theme === "light" ? "Dark Mode" : "Light Mode"}
            onClick={toggleTheme}
            className="p-2 rounded-full text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
          >
            {theme === "light" ? <Moon size={24} /> : <Sun size={24} />}
          </button>
          <span className="w-10 h-10 rounded-full bg-purple-600 flex justify-center items-center text-white font-semibold text-2xl">
            {user?.name?.charAt(0)}
          </span>

          <p className="text-gray-500 dark:text-gray-300 text-sm">
            {user?.name}
          </p>
        </div>
      </nav>
    </header>
  );
}
export default Navbar;
