import { Schema, model, Types } from "mongoose";

export interface IVegetableBill {
    _id: string;
    user: Types.ObjectId;

    date: Date;

    members: string[]; // ["Babita", "Poonam", "Manju"]

    items: {
        name: string;
        entries: Map<string, {
            qty: string;
            amount: number;
        }>;
    }[];

    totals: Map<string, number>; // member -> ₹

    grandTotal: number;

    createdOn: Date;
    updatedOn: Date;
}

const vegetableBillSchema = new Schema<IVegetableBill>({
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    date: {
        type: Date,
        required: true
    },

    members: {
        type: [String],
        required: true
    },

    items: [
        {
            name: { type: String, required: true },
            entries: {
                type: Map,
                of: {
                    qty: String,
                    amount: Number
                }
            }
        }
    ],

    totals: {
        type: Map,
        of: Number,
        required: true
    },

    grandTotal: {
        type: Number,
        required: true
    },

    createdOn: {
        type: Date,
        required: true
    },

    updatedOn: {
        type: Date,
        required: true
    }
});

const VegetableBillModel = model<IVegetableBill>(
    "VegetableBill",
    vegetableBillSchema
);

export default VegetableBillModel;
