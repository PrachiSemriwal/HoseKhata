import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Api from "../app/api";
import { LOCAL_USER_ID } from "../app/constants";
import { Screen } from "../app/app";

type MilkEntry = {
  _id: string;
  date: string;
  pricePerLitre: number;
  quantities: Record<string, number>;
};

export default function MilkHistory() {
  const navigate = useNavigate();
  const userId = localStorage.getItem(LOCAL_USER_ID);

  const [entries, setEntries] = useState<MilkEntry[]>([]);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // 🔐 Protect screen
  useEffect(() => {
    if (!userId) {
      navigate(Screen.login);
    }
  }, []);

  async function loadHistory() {
    if (!userId) return;

    let url = `/milk-entry?user=${userId}`;
    if (fromDate && toDate) {
      url += `&from=${fromDate}&to=${toDate}`;
    }

    try {
      const res = await Api.get(url);
      const json = JSON.parse(res.data);
      if (json.success) {
        setEntries(json.data);
      }
    } catch {
      alert("Failed to load milk history");
    }
  }

  useEffect(() => {
    loadHistory();
  }, []);

  function formatDate(date: string) {
    return new Date(date).toLocaleDateString("en-IN");
  }

  if (!userId) return null;

 return (
  <div
    className="min-h-screen px-4 py-6 relative flex items-center justify-center"
    style={{
      backgroundImage: "url('/milk.avif')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    }}
  >
    {/* 🌑 Overlay */}
    <div className="absolute inset-0 bg-black/30"></div>

    {/* Content */}
    <div className="relative z-10 w-full max-w-md lg:max-w-lg space-y-6">

      {/* 🌼 Header */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-sm">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-[#1F2937]">
              🥛 Milk History
            </h1>
            <p className="text-sm font-semibold text-gray-500">
              Daily milk usage records
            </p>
          </div>

          <button
            onClick={() => navigate(Screen.milk)}
            className="
              text-sm font-medium px-3 py-1 rounded-lg
              border border-[#1F2937] text-[#1F2937]
              hover:bg-[#1F2937] hover:text-white transition
            "
          >
            Back
          </button>
        </div>
      </div>

      {/* 📅 Filter */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-sm space-y-3">
        <h2 className="font-semibold text-[#1F2937]">
          Filter by Date
        </h2>

        <div className="grid grid-cols-2 gap-3">
          <input
            type="date"
            onChange={e => setFromDate(e.target.value)}
            className="border p-2 rounded-lg"
          />
          <input
            type="date"
            onChange={e => setToDate(e.target.value)}
            className="border p-2 rounded-lg"
          />
        </div>

        <button
          onClick={loadHistory}
          className="
            w-full border rounded-lg p-2 font-medium
            hover:bg-gray-100 transition
          "
        >
          Apply Filter
        </button>
      </div>

      {/* 📜 History List */}
      {entries.length === 0 && (
        <p className="text-center text-gray-200 text-sm">
          No milk entries found
        </p>
      )}

      <div className="space-y-4">
        {entries.map(entry => (
          <div
            key={entry._id}
            className="bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-sm"
          >
            <div className="flex justify-between items-center mb-2">
              <p className="font-semibold text-[#1F2937]">
                {formatDate(entry.date)}
              </p>
              <span className="text-sm text-gray-600">
                ₹{entry.pricePerLitre}/L
              </span>
            </div>

            <div className="space-y-1">
              {Object.entries(entry.quantities).map(
                ([name, litre]) => (
                  <p key={name} className="text-sm text-gray-700">
                    {name}: <b>{litre} L</b>
                  </p>
                )
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <p className="text-center text-xs text-gray-300 pt-2">
        Milk consumption history
      </p>

    </div>
  </div>
);

}
