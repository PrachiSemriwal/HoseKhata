import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Api from "../app/api";
import { LOCAL_USER_ID } from "../app/constants";
import { Screen } from "../app/app";

type VegetableBill = {
  _id: string;
  date: string;
  members: string[];
  items: {
    name: string;
    entries: Record<
      string,
      {
        qty: string;
        amount: number;
      }
    >;
  }[];
  totals: Record<string, number>;
  grandTotal: number;
};

export default function VegetableHistory() {
  const navigate = useNavigate();
  const userId = localStorage.getItem(LOCAL_USER_ID);

  const [bills, setBills] = useState<VegetableBill[]>([]);

  // 🔐 Protect screen
  useEffect(() => {
    if (!userId) {
      navigate(Screen.login);
    }
  }, []);

  async function loadHistory() {
    if (!userId) return;

    try {
      const res = await Api.get(`/vegetable?user=${userId}`);
      const json = JSON.parse(res.data);

      if (json.success) {
        setBills(json.data);
      }
    } catch {
      alert("Failed to load vegetable history");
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
      backgroundImage: "url('/vege.avif')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    }}
  >
    {/* 🌑 Overlay */}
    <div className="absolute inset-0 bg-black/30"></div>

    {/* Content */}
    <div className="relative z-10 w-full max-w-md lg:max-w-2xl space-y-6">

      {/* 🌼 Header */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-sm">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-[#1F2937]">
              🥬 Vegetable History
            </h1>
            <p className="text-sm font-semibold text-gray-500">
              Saved vegetable bills
            </p>
          </div>

          <button
            onClick={() => navigate(Screen.vegetables)}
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

      {/* Empty state */}
      {bills.length === 0 && (
        <p className="text-center text-gray-200 text-sm">
          No vegetable bills found
        </p>
      )}

      {/* 📜 Bills */}
      <div className="space-y-5">
        {bills.map(bill => (
          <div
            key={bill._id}
            className="bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-sm"
          >
            {/* Date & Total */}
            <div className="flex justify-between items-center mb-3">
              <p className="font-semibold text-[#1F2937]">
                {formatDate(bill.date)}
              </p>
              <p className="font-bold text-lg text-[#1F2937]">
                ₹{bill.grandTotal}
              </p>
            </div>

            {/* Items */}
            <div className="space-y-3">
              {bill.items.map((item, i) => (
                <div key={i}>
                  <p className="font-medium text-[#1F2937]">
                    {item.name}
                  </p>

                  <div className="ml-3 mt-1 space-y-1">
                    {Object.entries(item.entries).map(
                      ([member, entry]) => (
                        <p
                          key={member}
                          className="text-sm text-gray-700"
                        >
                          {member}: {entry.qty} – ₹{entry.amount}
                        </p>
                      )
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="border-t mt-4 pt-3">
              <h3 className="text-sm font-semibold text-gray-600 mb-1">
                Member Totals
              </h3>

              {Object.entries(bill.totals).map(
                ([member, amount]) => (
                  <p
                    key={member}
                    className="text-sm font-medium"
                  >
                    {member}: ₹{amount}
                  </p>
                )
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <p className="text-center text-xs text-gray-300 pt-2">
        Vegetable expense history
      </p>

    </div>
  </div>
);

}
