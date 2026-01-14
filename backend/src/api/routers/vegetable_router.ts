import { Router } from "express";
import { Types } from "mongoose";
import VegetableBillModel, { IVegetableBill } from "../models/vegetable_model";
import { SuccessResponse, FailureResponse } from "../../utils/api_response.util";

export default function VegetableBillRoutes() {
    const router = Router();

    // ✅ Create vegetable bill
    router.post("/", async (req, res) => {
        try {
            const data: Partial<IVegetableBill> = req.body;

            if (!data.user || !Types.ObjectId.isValid(data.user.toString())) {
                throw "valid user is required";
            }
            if (!data.date) throw "date is required";
            if (!data.members || data.members.length === 0) {
                throw "at least one member is required";
            }
            if (!data.items || data.items.length === 0) {
                throw "at least one vegetable item is required";
            }
            if (data.grandTotal === undefined) {
                throw "grandTotal is required";
            }

            delete data._id;
            data.createdOn = new Date();
            data.updatedOn = new Date();

            const bill = new VegetableBillModel(data);
            await bill.save();

            SuccessResponse(res, bill, "vegetable bill saved");
        }
        catch (ex) {
            FailureResponse(res, ex);
        }
    });

    // ✅ Get vegetable bills for user
    router.get("/", async (req, res) => {
        try {
            const { user } = req.query;

            if (!user || !Types.ObjectId.isValid(user.toString())) {
                throw "valid user id is required";
            }

            const bills = await VegetableBillModel
                .find({ user })
                .sort({ date: -1 });

            SuccessResponse(res, bills);
        }
        catch (ex) {
            FailureResponse(res, ex);
        }
    });

    return router;
}
