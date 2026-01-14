import { Link, useNavigate } from "react-router-dom";
import Api, { type IApiResponse } from "../../app/api";
import { LOCAL_USER_ID } from "../../app/constants";
import { useState } from "react";
import { Screen } from "../../app/app";
import type { IUser } from "../../interfaces/default";

export default function LoginScreen() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await Api.post(
        "/user/login",
        JSON.stringify(formData)
      );

      const json = JSON.parse(response.data) as IApiResponse;
      if (!json.success) throw json.message;

      const user = json.data as IUser;
      localStorage.setItem(LOCAL_USER_ID, user._id);

      navigate(Screen.home);
    } catch (ex: any) {
      setError(ex.toString());
    }

    setLoading(false);
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#f1f5f9]">
      <form
        onSubmit={submit}
        className="w-full max-w-md bg-white border border-[#cbd5e1] p-6 rounded-lg shadow-sm"
      >
        {/* Title */}
        <h1 className="text-2xl font-bold text-center text-[#0f172a] mb-1">
          HouseKhata 🏠
        </h1>
        <p className="text-center text-gray-600 mb-5 text-sm">
          Login to manage daily milk, vegetables & grocery
        </p>

        {/* Error */}
        {error && (
          <p className="mb-3 text-[#dc2626] border border-[#dc2626] bg-red-50 p-2 rounded text-sm">
            {error}
          </p>
        )}

        {/* Email */}
        <div className="mb-3">
          <label className="block text-sm font-medium text-[#0f172a] mb-1">
            Email
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={e =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
            disabled={isLoading}
            className="w-full border border-[#cbd5e1] p-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#0d9488]"
            placeholder="prachi@gmail.com"
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-[#0f172a] mb-1">
            Password
          </label>
          <input
            type="password"
            value={formData.password}
            onChange={e =>
              setFormData({ ...formData, password: e.target.value })
            }
            required
            disabled={isLoading}
            className="w-full border border-[#cbd5e1] p-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#0d9488]"
            placeholder="Enter password"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-[#0f172a] text-white p-2 rounded text-sm hover:bg-black"
        >
          {isLoading ? "Logging in..." : "Login"}
        </button>

        {/* Sign up link */}
        <p className="text-center mt-4 text-sm text-gray-700">
          New to Home Expense?{" "}
          <Link to={Screen.createAccount} className="text-[#0d9488] font-semibold">
            Create Account
          </Link>
        </p>
      </form>
    </div>
  );
}
