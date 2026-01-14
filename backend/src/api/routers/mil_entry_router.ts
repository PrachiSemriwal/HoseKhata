import { Router } from "express";
import { Types } from "mongoose";
import MilkEntryModel, { IMilkEntry } from "../models/milk_entry_model";
import { SuccessResponse, FailureResponse } from "../../utils/api_response.util";

export default function MilkEntryRoutes() {
    const router = Router();

    // ✅ GET daily milk entries (date range optional)
    router.get("/", async (req, res) => {
        try {
            const { user, from, to } = req.query;

            if (!user || !Types.ObjectId.isValid(user.toString())) {
                throw "valid user id is required";
            }

            const filters: any = { user };

            if (from && to) {
                filters.date = {
                    $gte: new Date(from.toString()),
                    $lte: new Date(to.toString())
                };
            }

            const entries = await MilkEntryModel
                .find(filters)
                .sort({ date: 1 });

            SuccessResponse(res, entries);
        }
        catch (ex) {
            FailureResponse(res, ex);
        }
    });

    // ✅ POST daily milk entry
    router.post("/", async (req, res) => {
        try {
            const data: Partial<IMilkEntry> = req.body;

            if (!data.user) throw "user is required";
            if (!data.date) throw "date is required";
            if (!data.pricePerLitre) throw "pricePerLitre is required";
            if (!data.quantities || Object.keys(data.quantities).length === 0) {
                throw "at least one member quantity is required";
            }

            delete data._id;
            data.createdOn = new Date();
            data.updatedOn = new Date();

            const entry = new MilkEntryModel(data);
            await entry.save();

            SuccessResponse(res, entry, "milk entry saved");
        }
        catch (ex) {
            FailureResponse(res, ex);
        }
    });

    return router;
}
