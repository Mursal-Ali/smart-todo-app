import toast from "react-hot-toast";
import { useState } from "react";
import { Link } from "react-router-dom";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import api from "../axios/api";
import AuthLayout from "../layouts/AuthLayout";
import { validateEmail } from "../utils/validators";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  // handle change
  const handleChange = (e) => {
    setEmail(e.target.value);

    setError("");
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      setError("Email is required!");
      return;
    }
    if (!validateEmail(email)) {
      setError("Invalid email format!");
      return;
    }

    try {
      setError("");

      const res = await api.post("/auth/forgot-password", { email });
      toast.success(res.data.message);
      console.log("ResetURL: ", res.data.resetUrl);
    } catch (error) {
      toast.error(error.response?.data?.message);
    }
  };

  return (
    <AuthLayout>
      <h2 className="text-black dark:text-white text-2xl font-bold mb-2 text-center">
        Forgot password
      </h2>
      <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 text-center">
        Enter your email to reset password
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="email"
          name="email"
          value={email}
          onChange={handleChange}
          placeholder="Enter your email..."
          error={error}
          success={email && validateEmail(email)}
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
