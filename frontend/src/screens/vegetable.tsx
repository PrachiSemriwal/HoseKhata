import { useState } from "react";
import Api from "../app/api";
import { LOCAL_USER_ID } from "../app/constants";
import { Link } from "react-router-dom";
import { Screen } from "../app/app";

type VegEntry = {
  qty: string;
  amount: number;
};

export default function VegetableScreen() {
  const user = localStorage.getItem(LOCAL_USER_ID)!;

  const [date, setDate] = useState("");
  const [members, setMembers] = useState<string[]>([]);
  const [items, setItems] = useState<
    {
      name: string;
      entries: Record<string, VegEntry>;
    }[]
  >([]);

  /* ---------- Helpers ---------- */

  function addMember() {
    const name = prompt("Enter member name");
    if (!name || members.includes(name)) return;
    setMembers([...members, name]);
  }

  function addVegetable() {
    setItems([...items, { name: "", entries: {} }]);
  }

  function updateEntry(
    itemIndex: number,
    member: string,
    field: "qty" | "amount",
    value: string
  ) {
    const newItems = [...items];
    const entry = newItems[itemIndex].entries[member] || {
      qty: "",
      amount: 0
    };

    newItems[itemIndex].entries[member] = {
      ...entry,
      [field]: field === "amount" ? Number(value) : value
    };

    setItems(newItems);
  }

  function getMemberTotal(member: string) {
    return items.reduce((sum, item) => {
      const entry = item.entries[member];
      return sum + (entry?.amount || 0);
    }, 0);
  }

  const grandTotal = members.reduce(
    (sum, m) => sum + getMemberTotal(m),
    0
  );

  async function saveVegetableBill() {
    if (!date || members.length === 0 || items.length === 0) {
      alert("Date, members and vegetables are required");
      return;
    }

    try {
      await Api.post(
        "/vegetable",
        JSON.stringify({
          user,
          date,
          members,
          items,
          totals: Object.fromEntries(
            members.map(m => [m, getMemberTotal(m)])
          ),
          grandTotal
        })
      );

      alert("Vegetable bill saved");
      setItems([]);
    } catch {
      alert("Failed to save vegetable bill");
    }
  }

  /* ---------- UI ---------- */

  return (
    <div
      className="min-h-screen px-4 py-6 relative flex items-center justify-center"
      style={{
        backgroundImage: "url('/vege.avif')",
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-md lg:max-w-lg space-y-6">

        {/* Header */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-[#1F2937]">
                🥬 Vegetables
              </h1>
              <p className="text-sm font-semibold text-gray-500">
                Weekly vegetable expense split
              </p>
            </div>

            <div className="flex flex-col items-center">
              <Link
                to={Screen.vegetableHistory}
                className="px-3 py-1 rounded-lg text-sm font-medium
                           border border-[#1F2937] text-[#1F2937]
                           hover:bg-[#1F2937] hover:text-white transition"
              >
                History
              </Link>
              <Link to={Screen.home} className="text-2xl">
                🏠
              </Link>
            </div>
          </div>
        </div>

        {/* Date */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-sm">
          <label className="text-sm font-medium text-gray-600">
            Shopping Date
          </label>
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            className="w-full mt-1 p-2 border rounded-lg"
          />
        </div>

        {/* Members */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-sm">
          <label className="text-sm font-medium text-gray-600">
            Members
          </label>

          <div className="flex gap-2 flex-wrap mt-2">
            {members.map(m => (
              <span key={m} className="px-3 py-1 border rounded-full text-sm">
                {m}
              </span>
            ))}

            <button
              onClick={addMember}
              className="px-3 py-1 border rounded-full text-sm text-emerald-600"
            >
              + Add
            </button>
          </div>
        </div>

        {/* Vegetables — STACKED */}
        {items.map((item, i) => (
          <div
            key={i}
            className="bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-sm space-y-3"
          >
            <input
              value={item.name}
              onChange={e => {
                const newItems = [...items];
                newItems[i].name = e.target.value;
                setItems(newItems);
              }}
              className="w-full p-2 border rounded-lg"
              placeholder="Vegetable name"
            />

            {members.map(m => (
              <div
                key={m}
                className="flex flex-col sm:flex-row gap-2 sm:items-center"
              >
                <span className="text-sm font-medium text-gray-700 sm:w-20">
                  {m}
                </span>

                <input
                  placeholder="Qty"
                  className="w-full sm:w-24 p-2 border rounded-lg text-sm"
                  onChange={e =>
                    updateEntry(i, m, "qty", e.target.value)
                  }
                />

                <input
                  type="number"
                  placeholder="₹"
                  className="w-full sm:w-32 p-2 border rounded-lg text-sm"
                  onChange={e =>
                    updateEntry(i, m, "amount", e.target.value)
                  }
                />
              </div>
            ))}
          </div>
        ))}

        <button
          onClick={addVegetable}
          className="w-full border rounded-lg p-2 text-sm bg-white/90"
        >
          + Add Vegetable
        </button>

        {/* Totals */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-sm">
          <h2 className="font-semibold mb-2 text-[#1F2937]">
            Totals
          </h2>

          {members.map(m => (
            <p key={m} className="text-sm">
              {m}: ₹{getMemberTotal(m)}
            </p>
          ))}

          <p className="font-bold mt-2">
            Grand Total: ₹{grandTotal}
          </p>
        </div>

        {/* Save */}
        <button
          onClick={saveVegetableBill}
          className="w-full bg-[#1F2937] text-white p-2 rounded-lg
                     font-medium hover:bg-black transition"
        >
          Save Vegetable Bill
        </button>
      </div>
    </div>
  );
}
