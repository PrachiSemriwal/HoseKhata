import { Router } from "express";
import { Types } from "mongoose";
import MilkEntryModel from "../models/milk_entry_model";
import MilkBillModel from "../models/milk_bill_model";
import { SuccessResponse, FailureResponse } from "../../utils/api_response.util";

export default function MilkBillRoutes() {
    const router = Router();

    // ✅ Generate milk bill for date range
    router.post("/generate", async (req, res) => {
        try {
            const { user, fromDate, toDate } = req.body;

            if (!user || !Types.ObjectId.isValid(user)) {
                throw "valid user id is required";
            }
            if (!fromDate || !toDate) {
                throw "fromDate and toDate are required";
            }

            const entries = await MilkEntryModel.find({
                user,
                date: {
                    $gte: new Date(fromDate),
                    $lte: new Date(toDate)
                }
            });

            if (entries.length === 0) {
                throw "no milk entries found for selected period";
            }

            const totalsInLitres = new Map<string, number>();
            const totalsInAmount = new Map<string, number>();

            let totalMilk = 0;
            let totalAmount = 0;

            for (const entry of entries) {
                for (const [member, litres] of entry.quantities.entries()) {
                    const prevLitres = totalsInLitres.get(member) || 0;
                    const newLitres = prevLitres + litres;

                    totalsInLitres.set(member, newLitres);

                    const amount = litres * entry.pricePerLitre;
                    const prevAmount = totalsInAmount.get(member) || 0;

                    totalsInAmount.set(member, prevAmount + amount);

                    totalMilk += litres;
                    totalAmount += amount;
                }
            }

            const bill = new MilkBillModel({
                user,
                fromDate,
                toDate,
                totalsInLitres,
                totalsInAmount,
                totalMilk,
                totalAmount,
                createdOn: new Date()
            });

            await bill.save();

            SuccessResponse(res, bill, "milk bill generated");
        }
        catch (ex) {
            FailureResponse(res, ex);
        }
    });

    // ✅ Get generated bills
    router.get("/", async (req, res) => {
        try {
            const { user } = req.query;

            if (!user || !Types.ObjectId.isValid(user.toString())) {
                throw "valid user id is required";
            }

            const bills = await MilkBillModel
                .find({ user })
                .sort({ createdOn: -1 });

            SuccessResponse(res, bills);
        }
        catch (ex) {
            FailureResponse(res, ex);
        }
    });

    return router;
}
