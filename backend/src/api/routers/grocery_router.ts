import { Router } from "express";
import { Types } from "mongoose";
import GroceryListModel, { IGroceryList } from "../models/grocery_model";
import { SuccessResponse, FailureResponse } from "../../utils/api_response.util";

export default function GroceryListRoutes() {
    const router = Router();

    // ✅ Create new grocery list
    router.post("/", async (req, res) => {
        try {
            const data: Partial<IGroceryList> = req.body;

            if (!data.user || !Types.ObjectId.isValid(data.user.toString())) {
                throw "valid user is required";
            }
            if (!data.title) throw "title is required";
            if (!data.items || data.items.length === 0) {
                throw "at least one grocery item is required";
            }

            delete data._id;
            data.createdOn = new Date();
            data.updatedOn = new Date();

            const list = new GroceryListModel(data);
            await list.save();

            SuccessResponse(res, list, "grocery list created");
        }
        catch (ex) {
            FailureResponse(res, ex);
        }
    });

    // ✅ Get all grocery lists for user
    router.get("/", async (req, res) => {
        try {
            const { user } = req.query;

            if (!user || !Types.ObjectId.isValid(user.toString())) {
                throw "valid user id is required";
            }

            const lists = await GroceryListModel
                .find({ user })
                .sort({ updatedOn: -1 });

            SuccessResponse(res, lists);
        }
        catch (ex) {
            FailureResponse(res, ex);
        }
    });

    // ✅ Copy an existing grocery list
    router.post("/copy/:id", async (req, res) => {
        try {
            const id = req.params.id;

            if (!Types.ObjectId.isValid(id)) {
                throw "invalid grocery list id";
            }

            const original = await GroceryListModel.findById(id);
            if (!original) throw "grocery list not found";

            const copiedList = new GroceryListModel({
                user: original.user,
                title: `${original.title} (Copy)`,
                items: original.items,
                createdOn: new Date(),
                updatedOn: new Date()
            });

            await copiedList.save();

            SuccessResponse(res, copiedList, "grocery list copied");
        }
        catch (ex) {
            FailureResponse(res, ex);
        }
    });

    // ✅ Update grocery list (edit items / quantity)
    router.put("/:id", async (req, res) => {
        try {
            const id = req.params.id;
            const { title, items } = req.body;

            if (!Types.ObjectId.isValid(id)) {
                throw "invalid grocery list id";
            }

            const list = await GroceryListModel.findById(id);
            if (!list) throw "grocery list not found";

            if (title) list.title = title;
            if (items) list.items = items;

            list.updatedOn = new Date();
            await list.save();

            SuccessResponse(res, list, "grocery list updated");
        }
        catch (ex) {
            FailureResponse(res, ex);
        }
    });

    // ✅ Delete grocery list (optional)
    router.delete("/:id", async (req, res) => {
        try {
            const id = req.params.id;

            if (!Types.ObjectId.isValid(id)) {
                throw "invalid grocery list id";
            }

            await GroceryListModel.findByIdAndDelete(id);

            SuccessResponse(res, null, "grocery list deleted");
        }
        catch (ex) {
            FailureResponse(res, ex);
        }
    });

    return router;
}
