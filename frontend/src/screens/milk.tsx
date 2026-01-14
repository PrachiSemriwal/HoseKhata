import { useState } from "react";
import Api from "../app/api";
import { LOCAL_USER_ID } from "../app/constants";
import { Link } from "react-router-dom";
import { Screen } from "../app/app";

export default function MilkScreen() {
    const user = localStorage.getItem(LOCAL_USER_ID)!;

    /* ---------- Daily Entry ---------- */
    const [date, setDate] = useState("");
    const [price, setPrice] = useState<number>(0);

    const [members, setMembers] = useState<string[]>([]);
    const [quantities, setQuantities] = useState<Record<string, number>>({});

    /* ---------- Bill Generation ---------- */
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [bill, setBill] = useState<any>(null);

    function addMember() {
        const name = prompt("Enter member name");
        if (!name) return;
        if (members.includes(name)) return;

        setMembers([...members, name]);
        setQuantities({ ...quantities, [name]: 0 });
    }

    async function saveDailyEntry() {
        if (!date || price <= 0 || members.length === 0) {
            alert("Date, price and at least one member are required");
            return;
        }

        try {
            await Api.post(
                "/milk-entry",
                JSON.stringify({
                    user,
                    date,
                    pricePerLitre: price,
                    quantities
                })
            );

            alert("Milk entry saved");
            setQuantities({});
        } catch (e) {
            alert("Failed to save milk entry");
        }
    }

    async function generateBill() {
        if (!fromDate || !toDate) {
            alert("Select date range");
            return;
        }

        try {
            const res = await Api.post(
                "/milk-bill/generate",
                JSON.stringify({ user, fromDate, toDate })
            );

            const json = JSON.parse(res.data);
            setBill(json.data);
        } catch {
            alert("Failed to generate bill");
        }
    }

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

                {/* 🌼 Header Card */}
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-sm">
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-3xl font-bold text-[#1F2937]">
                                🥛 Milk
                            </h1>
                            <p className="text-sm font-semibold text-gray-500">
                                Daily milk entries & monthly bill
                            </p>
                        </div>

                        <div className="flex flex-col justify-center items-center text-center">
                            <Link
                                to={Screen.milkHistory}
                                className="
                                        px-3 py-1 rounded-lg text-sm font-medium
                                        border border-[#1F2937] text-[#1F2937]
                                        hover:bg-[#1F2937] hover:text-white transition
                                        "
                            >
                                History
                            </Link>
                            <Link
                                to={Screen.home}
                                className="text-2xl"
                            >
                                🏠
                            </Link>
                        </div>

                    </div>
                </div>

                {/* 🧾 Daily Entry */}
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-sm space-y-4">
                    <h2 className="font-semibold text-[#1F2937]">
                        Daily Milk Entry
                    </h2>

                    <div>
                        <label className="text-sm font-medium text-gray-600">Date</label>
                        <input
                            type="date"
                            value={date}
                            onChange={e => setDate(e.target.value)}
                            className="w-full mt-1 p-2 border rounded-lg"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-600">
                            Price per litre (₹)
                        </label>
                        <input
                            type="number"
                            value={price}
                            onChange={e => setPrice(Number(e.target.value))}
                            className="w-full mt-1 p-2 border rounded-lg"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-600">
                            Members
                        </label>
                        <div className="flex gap-2 flex-wrap mt-2">
                            {members.map(m => (
                                <span
                                    key={m}
                                    className="px-3 py-1 border rounded-full text-sm"
                                >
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

                    {members.length > 0 && (
                        <div className="space-y-2">
                            {members.map(m => (
                                <div
                                    key={m}
                                    className="flex justify-between items-center gap-3"
                                >
                                    <span className="text-sm font-medium text-gray-700">
                                        {m}
                                    </span>
                                    <input
                                        type="number"
                                        step="0.5"
                                        placeholder="Litres"
                                        className="w-24 p-2 border rounded-lg"
                                        onChange={e =>
                                            setQuantities({
                                                ...quantities,
                                                [m]: Number(e.target.value)
                                            })
                                        }
                                    />
                                </div>
                            ))}
                        </div>
                    )}

                    <button
                        onClick={saveDailyEntry}
                        className="
            w-full bg-[#1F2937] text-white
            p-2 rounded-lg font-medium
            hover:bg-black transition
          "
                    >
                        Save Today’s Milk
                    </button>
                </div>

                {/* 📊 Bill Generation */}
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-sm space-y-4">
                    <h2 className="font-semibold text-[#1F2937]">
                        Generate Milk Bill
                    </h2>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-sm text-gray-600">From</label>
                            <input
                                type="date"
                                onChange={e => setFromDate(e.target.value)}
                                className="w-full p-2 border rounded-lg"
                            />
                        </div>
                        <div>
                            <label className="text-sm text-gray-600">To</label>
                            <input
                                type="date"
                                onChange={e => setToDate(e.target.value)}
                                className="w-full p-2 border rounded-lg"
                            />
                        </div>
                    </div>

                    <button
                        onClick={generateBill}
                        className="w-full border rounded-lg p-2 font-medium"
                    >
                        Generate Bill
                    </button>

                    {bill && (
                        <div className="bg-gray-50 border rounded-xl p-4">
                            <h3 className="font-semibold mb-2">
                                Bill Summary
                            </h3>

                            {Object.entries(bill.totalsInLitres).map(
                                ([name, litres]: any) => (
                                    <p key={name} className="text-sm">
                                        {name}: {litres} L
                                    </p>
                                )
                            )}

                            <p className="mt-2 font-medium">
                                Total Milk: {bill.totalMilk} L
                            </p>
                            <p className="font-medium">
                                Total Amount: ₹{bill.totalAmount}
                            </p>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );

}
