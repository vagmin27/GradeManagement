import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import API from "../services/api";

function Login() {

  const navigate = useNavigate();

  const [form, setForm] =
    useState({
      loginId: "",
      password: "",
    });

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");

    if (
      !form.loginId ||
      !form.password
    ) {
      return setError(
        "Please fill all fields"
      );
    }

    try {

      setLoading(true);

      const res = await API.post(
        "/auth/login",
        form
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      navigate("/dashboard");

    } catch (error) {

      setError(
        error.response?.data?.message ||
        "Login Failed"
      );

    } finally {

      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-300 px-4">

      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-md p-8 rounded-2xl shadow-2xl"
      >

        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold text-blue-700">
            Grade Management
          </h1>

          <p className="text-gray-500 mt-2">
            Login to continue
          </p>

        </div>

        {error && (
          <div className="bg-red-100 text-red-600 p-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* EMAIL OR STUDENT ID */}

        <div className="mb-4">

          <label className="block mb-2 font-medium">
            Email or Student ID
          </label>

          <input
            type="text"
            placeholder="Enter email or student ID"
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={form.loginId}
            onChange={(e) =>
              setForm({
                ...form,
                loginId: e.target.value,
              })
            }
          />

        </div>

        {/* PASSWORD */}

        <div className="mb-6">

          <label className="block mb-2 font-medium">
            Password
          </label>

          <div className="relative">

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="Enter password"
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.password}
              onChange={(e) =>
                setForm({
                  ...form,
                  password: e.target.value,
                })
              }
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
              className="absolute right-3 top-3 text-sm text-blue-600"
            >
              {
                showPassword
                  ? "Hide"
                  : "Show"
              }
            </button>

          </div>

        </div>

        {/* LOGIN BUTTON */}

        <button
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 transition text-white p-3 rounded-lg font-semibold"
        >
          {
            loading
              ? "Logging in..."
              : "Login"
          }
        </button>

        {/* REGISTER */}

        <p className="text-center mt-6 text-gray-600">

          Don’t have an account?

          <Link
            to="/register"
            className="text-blue-700 font-semibold ml-1"
          >
            Register
          </Link>

        </p>

      </form>
    </div>
  );
}

export default Login;