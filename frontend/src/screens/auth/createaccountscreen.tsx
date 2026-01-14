import { Link, useNavigate } from "react-router-dom";
import Api, { type IApiResponse } from "../../app/api";
import { LOCAL_USER_ID } from "../../app/constants";
import { useState } from "react";
import { Screen } from "../../app/app";

export default function CreateAccountScreen() {
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [isLoading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    cPassword: ""
  });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (formData.password !== formData.cPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const response = await Api.post(
        "/user/create",
        JSON.stringify(formData)
      );

      const json = JSON.parse(response.data) as IApiResponse;
      if (!json.success) throw json.message;

      localStorage.setItem(LOCAL_USER_ID, json.data._id);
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
          Manage daily milk, vegetables & grocery easily
        </p>

        {/* Error */}
        {error && (
          <p className="mb-3 text-[#dc2626] border border-[#dc2626] bg-red-50 p-2 rounded text-sm">
            {error}
          </p>
        )}

        {/* Full Name */}
        <div className="mb-3">
          <label className="block text-sm font-medium text-[#0f172a] mb-1">
            Your Name
          </label>
          <input
            type="text"
            value={formData.fullname}
            onChange={e =>
              setFormData({ ...formData, fullname: e.target.value })
            }
            required
            disabled={isLoading}
            className="w-full border border-[#cbd5e1] p-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#0d9488]"
            placeholder="Ex. Prachi"
          />
        </div>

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
        <div className="mb-3">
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
            placeholder="Create password"
          />
        </div>

        {/* Confirm Password */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-[#0f172a] mb-1">
            Confirm Password
          </label>
          <input
            type="password"
            value={formData.cPassword}
            onChange={e =>
              setFormData({ ...formData, cPassword: e.target.value })
            }
            required
            disabled={isLoading}
            className="w-full border border-[#cbd5e1] p-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#0d9488]"
            placeholder="Re-enter password"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-[#0f172a] text-white p-2 rounded text-sm hover:bg-black"
        >
          {isLoading ? "Creating..." : "Create Home Account"}
        </button>

        {/* Login */}
        <p className="text-center mt-4 text-sm text-gray-700">
          Already using Home Expense?{" "}
          <Link to={Screen.login} className="text-[#0d9488] font-semibold">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
