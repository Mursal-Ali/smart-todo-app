import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useState } from "react";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import api from "../axios/api";
import AuthLayout from "../layouts/AuthLayout";
import useAuth from "../hooks/useAuth";
import { validateEmail, validatePassword } from "../utils/validators";

const initialForm = {
  email: "",
  password: "",
};

function Login() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({}); // field error

  const { loginState } = useAuth();
  const navigate = useNavigate();

  // handle change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });

    setErrors((prev) => ({
      ...prev,
      [e.target.name]: "",
    }));
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    const { email, password } = form;

    if (!email) {
      newErrors.email = "Email is required!";
    }
    if (!validateEmail(email)) {
      newErrors.email = "Invalid email format!";
    }

    if (!password) {
      newErrors.password = "Password is required!";
    }
    if (!validatePassword(password)) {
      newErrors.password = "Invalid password format!";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setErrors({});

      const res = await api.post("/auth/login", form);
      toast.success(res.data.message);
      loginState(res.data.user, res.data.token);
      setForm(initialForm);
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
    }
  };

  return (
    <AuthLayout>
      <h2 className="text-black dark:text-white text-2xl font-bold mb-2 text-center">Welcome back</h2>
      <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 text-center">Sign in to continue</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter your email..."
          error={errors.email}
          success={form.email && validateEmail(form.email)}
        />

        <Input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Enter your password..."
          error={errors.password}
          success={form.password && validatePassword(form.password)}
        />

        <Link to="/forgot-password" className="text-blue-500 text-right block">
          Forgot password?
        </Link>

        <p className="text-gray-500 dark:text-gray-400 text-center text-sm">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-blue-600 dark:text-blue-500 font-bold hover:underline"
          >
            Sign Up
          </Link>
        </p>

        <Button
          type="submit"
          className="bg-blue-500 text-white hover:bg-blue-600"
        >
          Login
        </Button>
      </form>
    </AuthLayout>
  );
}
export default Login;
