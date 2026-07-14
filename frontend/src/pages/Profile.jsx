import { useState } from "react";
import toast from "react-hot-toast";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import useAuth from "../hooks/useAuth";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../axios/api";

function Profile() {
  const { user, logoutState, updateUser } = useAuth();

  const [isEditing, setIsEditing] = useState(false);

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const res = await api.patch("/users/profile", form);

      updateUser(res.data.user);

      toast.success(res.data.message);

      setIsEditing(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Profile update failed");
    }
  };

  return (
    <DashboardLayout>
      <div className="flex justify-center items-center p-6 bg-gray-100 dark:bg-gray-950 min-h-screen">
        <div className="bg-white dark:bg-gray-900 shadow-lg p-6 w-full rounded-xl mb-auto dark:border border-gray-500">
          <div className="flex gap-3 items-center mb-6">
            <span className="w-12 h-12 rounded-full bg-purple-600 text-white text-3xl font-medium flex justify-center items-center">
              {user?.name?.charAt(0)}
            </span>

            <p className="font-medium text-black dark:text-white">
              {user?.name}
            </p>
          </div>

          {!isEditing ? (
            <>
              <div className="flex flex-col gap-4 text-gray-400 mb-6">
                <p>
                  <span className="text-gray-800 dark:text-gray-500 font-medium">
                    Name:
                  </span>{" "}
                  {user?.name}
                </p>

                <p>
                  <span className="text-gray-800 dark:text-gray-500 font-medium">
                    Email:
                  </span>{" "}
                  {user?.email}
                </p>

                <p className="text-green-500">
                  <span className="text-gray-800 dark:text-gray-500 font-medium">
                    Account Status:
                  </span>{" "}
                  Active
                </p>
              </div>

              <div className="flex gap-4">
                <Button
                  className="bg-red-500 text-white hover:bg-red-600"
                  onClick={logoutState}
                >
                  Logout
                </Button>

                <Button
                  className="bg-blue-500 text-white hover:bg-blue-600"
                  onClick={() => {
                    setForm({
                      name: user.name,
                      email: user.email,
                    });

                    setIsEditing(true);
                  }}
                >
                  Edit Profile
                </Button>
              </div>
            </>
          ) : (
            <form onSubmit={handleUpdate} className="space-y-4">
              <Input
                label="Name"
                name="name"
                value={form.name}
                onChange={handleChange}
              />

              <Input
                label="Email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
              />

              <div className="flex gap-4">
                <Button
                  type="button"
                  className="bg-red-500 text-white hover:bg-red-600"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  className="bg-blue-500 text-white hover:bg-blue-600"
                >
                  Save Changes
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Profile;
