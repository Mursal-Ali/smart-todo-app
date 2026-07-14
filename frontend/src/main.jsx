import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import AuthProvider from "./context/AuthContext.jsx";
import { Toaster } from "react-hot-toast";
import TaskProvider from "./context/TaskContext.jsx";
import ThemeProvider from "./context/ThemeContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <TaskProvider>
          <ThemeProvider>
            <Toaster position="top-center" />
            <App />
          </ThemeProvider>
        </TaskProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
