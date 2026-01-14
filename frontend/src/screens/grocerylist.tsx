import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Api from "../app/api";
import { LOCAL_USER_ID } from "../app/constants";
import { Screen } from "../app/app";

export default function GroceryHistory() {
  const navigate = useNavigate();
  const userId = localStorage.getItem(LOCAL_USER_ID);

  const [lists, setLists] = useState<any[]>([]);

  // 🔐 Protect screen
  useEffect(() => {
    if (!userId) {
      navigate(Screen.login);
    }
  }, []);

  async function loadLists() {
    if (!userId) return;

    try {
      const res = await Api.get(`/grocery-list?user=${userId}`);
      const json = JSON.parse(res.data);
      if (json.success) {
        setLists(json.data);
      }
    } catch {
      alert("Failed to load grocery history");
    }
  }

  useEffect(() => {
    loadLists();
  }, []);

  function shareList(list: any) {
    const text =
      `🛒 Grocery List: ${list.title}\n\n` +
      list.items
        .map((i: any) => `• ${i.name} – ${i.quantity}`)
        .join("\n");

    if (navigator.share) {
      navigator.share({
        title: list.title,
        text
      });
    } else {
      // Fallback (desktop)
      navigator.clipboard.writeText(text);
      alert("Grocery list copied to clipboard");
    }
  }

  function copyList(list: any) {
    navigate(Screen.grocery, {
      state: {
        title: list.title + " (Copy)",
        items: list.items
      }
    });
  }

  if (!userId) return null;

  return (
  <div
    className="min-h-screen px-4 py-6 relative flex items-center justify-center"
    style={{
      backgroundImage: "url('/grocery.avif')",
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  >
    {/* Overlay */}
    <div className="absolute inset-0 bg-black/30"></div>

    {/* Content */}
    <div className="relative z-10 w-full max-w-md lg:max-w-lg space-y-6">

      {/* 🌼 Header */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-sm">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-[#1F2937]">
              🛒 Grocery History
            </h1>
            <p className="text-sm font-semibold text-gray-500">
              Saved grocery lists
            </p>
          </div>

          <button
            onClick={() => navigate(Screen.grocery)}
            className="
              px-3 py-1 rounded-lg text-sm font-medium
              border border-[#1F2937] text-[#1F2937]
              hover:bg-[#1F2937] hover:text-white transition
            "
          >
            Back
          </button>
        </div>
      </div>

      {/* Empty State */}
      {lists.length === 0 && (
        <p className="text-center text-gray-200 text-sm">
          No grocery lists found
        </p>
      )}

      {/* 📦 Lists */}
      <div className="space-y-4">
        {lists.map(list => (
          <div
            key={list._id}
            className="bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-sm"
          >
            {/* Title + Actions */}
            <div className="flex justify-between items-center mb-3">
              <p className="font-semibold text-[#1F2937]">
                {list.title}
              </p>

              <div className="flex gap-3">
                <button
                  onClick={() => shareList(list)}
                  className="text-sm text-blue-600 font-medium"
                >
                  Share
                </button>
                <button
                  onClick={() => copyList(list)}
                  className="text-sm text-emerald-600 font-medium"
                >
                  Copy
                </button>
              </div>
            </div>

            {/* Items */}
            <ul className="space-y-1 text-sm text-gray-700 list-disc ml-5">
              {list.items.map((item: any, i: number) => (
                <li key={i}>
                  {item.name} – {item.quantity}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Footer */}
      <p className="text-center text-xs text-gray-300 pt-2">
        Grocery planning made simple
      </p>

    </div>
  </div>
);

}
