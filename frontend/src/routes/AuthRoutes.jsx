import { Navigate, Route, Routes } from "react-router-dom";
import Register from "../pages/Register";
import Login from "../pages/Login";
import ForgotPassword from "../pages/ForgotPassword";
import ResetPassword from "../pages/ResetPassword";
import Dashboard from "../pages/Dashboard";
import ProtectedRoute from "./ProtectedRoute";
import NotFound from "../pages/NotFound";
import Profile from "../pages/Profile";
import Settings from "../pages/Settings";
import Tasks from "../pages/Tasks";
import { useState } from "react";
import TaskModal from "../components/tasks/TaskModal";

function AuthRoutes() {
  const [showModal, setShowModal] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [filter, setFilter] = useState("All");

  const onOpen = () => {
    setShowModal(true);
  };

  const onClose = () => {
    setShowModal(false);
    setEditTask(null);
  };

  return (
    <>
      {showModal && (
        <TaskModal
          editTask={editTask}
          setEditTask={setEditTask}
          onClose={onClose}
          showModal={showModal}
        />
      )}

      <Routes>
        {/* default */}
        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="register" element={<Register />} />

        <Route path="login" element={<Login />} />

        <Route path="forgot-password" element={<ForgotPassword />} />

        <Route path="reset-password/:token" element={<ResetPassword />} />

        {/* protected */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard setEditTask={setEditTask} onOpen={onOpen} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />

        <Route
          path="/tasks"
          element={
            <ProtectedRoute>
              <Tasks
                onOpen={onOpen}
                onClose={onClose}
                editTask={editTask}
                setEditTask={setEditTask}
                showModal={showModal}
                filter={filter}
                setFilter={setFilter}
              />
            </ProtectedRoute>
          }
        />

        {/* not found page*/}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
export default AuthRoutes;
