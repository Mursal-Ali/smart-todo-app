import { useState, useEffect, createContext } from "react";
import useAuth from "../hooks/useAuth";
import api from "../axios/api";

const ThemeContext = createContext();
export { ThemeContext };

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const { user } = useAuth();

  const toggleTheme = async () => {
    const newTheme = theme === "light" ? "dark" : "light";

    setTheme(newTheme);

    try {
      await api.patch("/users/theme", { theme: newTheme });

      const storedUser = JSON.parse(localStorage.getItem("user"));

      if (storedUser) {
        storedUser.theme = newTheme;

        localStorage.setItem("user", JSON.stringify(storedUser));
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    if (user) {
      setTheme(user.theme);
    } else {
      setTheme("light");
    }
  }, [user]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
export default ThemeProvider;
