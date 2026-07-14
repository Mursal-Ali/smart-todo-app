import toast from "react-hot-toast";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import api from "../axios/api";
import AuthLayout from "../layouts/AuthLayout";
import { validatePassword } from "../utils/validators";

function ForgotPassword() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const { token } = useParams();

  // handle change
  const handleChange = (e) => {
    setPassword(e.target.value);

    setError("");
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!password) {
      setError("Password is required!");
      return;
    }
    if (!validatePassword(password)) {
      setError("Invalid password format!");
      return;
    }

    try {
      setError("");

      const res = await api.post(`/auth/reset-password/${token}`, {
        password,
      });
      toast.success(res.data.message);
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (error) {
      toast.error(error.response?.data?.message);
    }
  };

  return (
    <AuthLayout>
      <h2 className="text-black dark:text-white text-2xl font-bold mb-2 text-center">
        Reset password
      </h2>
      <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 text-center">
        Enter your new password
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="password"
          name="password"
          value={password}
          onChange={handleChange}
          placeholder="Enter your password..."
          error={error}
          success={password && validatePassword(password)}
        />

        <p className="text-gray-500 dark:text-gray-400 text-right text-sm">
          Remember your account?{" "}
          <Link
            to="/login"
            className="text-blue-600 dark:text-blue-500 font-bold hover:underline"
          >
            Login
          </Link>
        </p>

        <Button
          type="submit"
          className="bg-blue-500 text-white hover:bg-blue-600"
        >
          Send Reset Link
        </Button>
      </form>
    </AuthLayout>
  );
}
export default ForgotPassword;
