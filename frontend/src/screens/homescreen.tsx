import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Api from "../app/api";
import { LOCAL_USER_ID } from "../app/constants";
import { Screen } from "../app/app";

export default function HomeScreen() {
  const navigate = useNavigate();
  const userId = localStorage.getItem(LOCAL_USER_ID);

  const [userName, setUserName] = useState("");

  async function loadUser() {
    if (!userId) return;
    try {
      const res = await Api.get(`/user/${userId}`);
      const json = JSON.parse(res.data);
      if (json.success) setUserName(json.data.fullname);
    } catch { }
  }

  useEffect(() => {
    loadUser();
  }, [userId]);

  function logout() {
    if (!window.confirm("Do you want to logout?")) return;
    localStorage.removeItem(LOCAL_USER_ID);
    setUserName("");
    navigate(Screen.login);
  }

  function goTo(screen: string) {
    if (!userId) {
      navigate(Screen.login);
      return;
    }
    navigate(screen);
  }

  return (
    <div className="min-h-screen px-4 py-6 relative flex items-center justify-center"
      style={{
        backgroundImage:
          "url('/house.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}>
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-10 w-full max-w-md lg:max-w-lg mx-auto space-y-6">
        
        {/* 🌼 Welcome Card */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-[#1F2937]">HomeKhata 🏠</h1>
              <p className="text-sm font-semibold text-gray-500">
                Control Home Expense
              </p>

              {userName ? (
                <p className="mt-1 text-[#6B7280]">
                  Welcome,{" "}
                  <span className="font-semibold text-[#1F2937]">
                    {userName}
                  </span>
                </p>
              ) : (
                <p className="mt-1 text-[#6B7280]">
                  Track and manage your family expenses
                </p>
              )}
            </div>

            {userId && (
              <button
                onClick={logout}
                className="text-sm text-red-600 font-medium"
              >
                Logout
              </button>
            )}
          </div>

          {!userId && (
            <div className="mt-4">
              <Link
                to={Screen.login}
                className="
                  inline-block px-4 py-2 rounded-lg
                  bg-[#1F2937] text-white
                  hover:bg-black transition
                "
              >
                Login to continue
              </Link>
            </div>
          )}
        </div>

        {/* 📦 Expense Sections */}
        <div className="space-y-4">

          {/* Milk */}
          <div
            onClick={() => goTo(Screen.milk)}
            className="
              cursor-pointer bg-white rounded-2xl p-5
              shadow-sm hover:shadow-md transition
              border-l-4 border-[#F59E0B]
            "
          >
            <div className="flex items-center gap-4">
              <div className="text-3xl">🥛</div>
              <div>
                <h2 className="text-lg font-semibold text-[#1F2937]">
                  Milk
                </h2>
                <p className="text-sm text-[#6B7280]">
                  Daily entries & monthly bill
                </p>
              </div>
            </div>
          </div>

          {/* Vegetables */}
          <div
            onClick={() => goTo(Screen.vegetables)}
            className="
              cursor-pointer bg-white rounded-2xl p-5
              shadow-sm hover:shadow-md transition
              border-l-4 border-green-500
            "
          >
            <div className="flex items-center gap-4">
              <div className="text-3xl">🥬</div>
              <div>
                <h2 className="text-lg font-semibold text-[#1F2937]">
                  Vegetables
                </h2>
                <p className="text-sm text-[#6B7280]">
                  Weekly vegetable expense
                </p>
              </div>
            </div>
          </div>

          {/* Grocery */}
          <div
            onClick={() => goTo(Screen.grocery)}
            className="
              cursor-pointer bg-white rounded-2xl p-5
              shadow-sm hover:shadow-md transition
              border-l-4 border-blue-500
            "
          >
            <div className="flex items-center gap-4">
              <div className="text-3xl">🛒</div>
              <div>
                <h2 className="text-lg font-semibold text-[#1F2937]">
                  Grocery
                </h2>
                <p className="text-sm text-[#6B7280]">
                  Create & reuse grocery lists
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Footer hint */}
        <p className="text-center text-xs text-[#b8b8b9] pt-4">
          Made for simple family expense tracking
        </p>
      </div>
    </div>
  );
}
