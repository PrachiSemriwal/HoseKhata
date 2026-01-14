import { useEffect, useState } from "react";
import Api from "../app/api";
import { LOCAL_USER_ID } from "../app/constants";
import { Link } from "react-router-dom";
import { Screen } from "../app/app";


type GroceryItem = {
  name: string;
  quantity: string;
};

export default function GroceryScreen() {
  const user = localStorage.getItem(LOCAL_USER_ID)!;

  const [title, setTitle] = useState("");
  const [items, setItems] = useState<GroceryItem[]>([]);
  const [lists, setLists] = useState<any[]>([]);

  /* ---------- Load saved lists ---------- */

  async function loadLists() {
    try {
      const res = await Api.get(`/grocery-list?user=${user}`);
      const json = JSON.parse(res.data);
      setLists(json.data || []);
    } catch {
      alert("Failed to load grocery lists");
    }
  }

  useEffect(() => {
    loadLists();
  }, []);

  /* ---------- Item actions ---------- */

  function addItem() {
    setItems([...items, { name: "", quantity: "" }]);
  }

  function deleteItem(index: number) {
    setItems(items.filter((_, i) => i !== index));
  }

  /* ---------- List actions ---------- */

  function copyList(list: any) {
    setTitle(list.title + " (Copy)");
    setItems(list.items || []);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function saveList() {
    if (!title || items.length === 0) {
      alert("Title and items are required");
      return;
    }

    try {
      await Api.post(
        "/grocery-list",
        JSON.stringify({
          user,
          title,
          items
        })
      );

      alert("Grocery list saved");
      setTitle("");
      setItems([]);
      loadLists();
    } catch {
      alert("Failed to save grocery list");
    }
  }

  async function deleteList(id: string) {
    const ok = window.confirm("Delete this grocery list?");
    if (!ok) return;

    try {
      await Api.delete(`/grocery-list/${id}`);
      loadLists();
    } catch {
      alert("Failed to delete grocery list");
    }
  }

  /* ---------- UI ---------- */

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
            <h1 className="text-3xl font-bold text-[#1F2937]">
              🛒 Grocery
            </h1>
            <p className="text-sm font-semibold text-gray-500">
              Create & manage grocery lists
            </p>
          </div>
          <div className="flex flex-col items-center">
              <Link
                to={Screen.groceryHistory}
                className="px-3 py-1 rounded-lg text-sm font-medium
                           border border-[#1F2937] text-[#1F2937]
                           hover:bg-[#1F2937] hover:text-white transition"
              >
               Grocery List
              </Link>
              <Link to={Screen.home} className="text-2xl">
                🏠
              </Link>
            </div>
        </div>
      </div>

      {/* ➕ Create Grocery List */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-sm space-y-4">
        <h2 className="font-semibold text-[#1F2937]">
          Create Grocery List
        </h2>

        <div>
          <label className="text-sm font-medium text-gray-600">
            List Name
          </label>
          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="w-full mt-1 p-2 border rounded-lg"
            placeholder="Monthly Grocery"
          />
        </div>

        {/* Items */}
        <div className="space-y-3">
          {items.map((item, i) => (
            <div
              key={i}
              className="flex flex-col sm:flex-row gap-2 items-center"
            >
              <input
                value={item.name}
                onChange={e => {
                  const newItems = [...items];
                  newItems[i].name = e.target.value;
                  setItems(newItems);
                }}
                className="w-full sm:flex-1 p-2 border rounded-lg"
                placeholder="Rice"
              />

              <input
                value={item.quantity}
                onChange={e => {
                  const newItems = [...items];
                  newItems[i].quantity = e.target.value;
                  setItems(newItems);
                }}
                className="w-full sm:w-24 p-2 border rounded-lg"
                placeholder="5 kg"
              />

              <button
                onClick={() => deleteItem(i)}
                className="text-red-600 font-bold px-2"
                title="Delete item"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        <div className="flex gap-3 pt-2">
          <button
            onClick={addItem}
            className="flex-1 border rounded-lg p-2 text-sm font-medium"
          >
            + Add Item
          </button>

          <button
            onClick={saveList}
            className="
              flex-1 bg-[#1F2937] text-white
              rounded-lg p-2 text-sm font-medium
              hover:bg-black transition
            "
          >
            Save List
          </button>
        </div>
      </div>

      {/* 📦 Saved Grocery Lists */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-sm">
        <h2 className="font-semibold mb-3 text-[#1F2937]">
          Saved Grocery Lists
        </h2>

        {lists.length === 0 && (
          <p className="text-sm text-gray-500">
            No grocery lists yet
          </p>
        )}

        <div className="space-y-3">
          {lists.map(list => (
            <div
              key={list._id}
              className="border rounded-xl p-4 flex justify-between items-center"
            >
              <div>
                <p className="font-medium text-[#1F2937]">
                  {list.title}
                </p>
                <p className="text-xs text-gray-500">
                  {list.items.length} items
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => copyList(list)}
                  className="text-sm text-emerald-600 font-semibold"
                >
                  Copy
                </button>

                <button
                  onClick={() => deleteList(list._id)}
                  className="text-sm text-red-600 font-semibold"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <p className="text-center text-xs text-gray-300">
        Simple grocery planning for your home
      </p>

    </div>
  </div>
);


}
