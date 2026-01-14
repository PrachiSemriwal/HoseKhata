import { Schema, model, Types } from "mongoose";

export interface IGroceryItem {
    name: string;
    quantity: string; // "2kg", "1 packet", etc.
}

export interface IGroceryList {
    _id: string;
    user: Types.ObjectId;
    title: string;            // "Monthly Grocery", "Festival Grocery"
    items: IGroceryItem[];
    createdOn: Date;
    updatedOn: Date;
}

const groceryListSchema = new Schema<IGroceryList>({
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    title: {
        type: String,
        required: true
    },

    items: [
        {
            name: { type: String, required: true },
            quantity: { type: String, required: true }
        }
    ],

    createdOn: {
        type: Date,
        required: true
    },

    updatedOn: {
        type: Date,
        required: true
    }
});

const GroceryListModel = model<IGroceryList>(
    "GroceryList",
    groceryListSchema
);

export default GroceryListModel;
