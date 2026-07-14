import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useState } from "react";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import api from "../axios/api";
import AuthLayout from "../layouts/AuthLayout";
import {
  validateName,
  validateEmail,
  validatePassword,
} from "../utils/validators";

const initialForm = {
  name: "",
  email: "",
  password: "",
};

function Register() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({}); // field error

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

    const { name, email, password } = form;

    if (!name) {
      newErrors.name = "Name is required!";
    }
    if (!validateName(name)) {
      newErrors.name = "Name must at least 3 chars!";
    }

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

      const res = await api.post("/auth/register", form);
      toast.success(res.data.message);
      setForm(initialForm);
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
    }
  };

  return (
    <AuthLayout>
      <h2 className="text-black dark:text-white text-2xl font-bold mb-2 text-center">
        Create Account
      </h2>
      <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 text-center">
        Sign up to get started
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter your full name..."
          error={errors.name}
          success={form.name && validateName(form.name)}
        />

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

        <p className="text-gray-500 dark:text-gray-400 text-right text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 dark:text-blue-500 font-bold hover:underline">
            Sign In
          </Link>
        </p>

        <Button
          type="submit"
          className="bg-blue-500 text-white hover:bg-blue-600"
        >
          Create Account
        </Button>
      </form>
    </AuthLayout>
  );
}
export default Register;
