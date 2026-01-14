import { Schema, model, Types } from "mongoose";

export interface IMilkBill {
    _id: string;
    user: Types.ObjectId;
    fromDate: Date;
    toDate: Date;

    totalsInLitres: Map<string, number>;   // Babita -> 15L
    totalsInAmount: Map<string, number>;   // Babita -> ₹960

    totalMilk: number;                     // total litres
    totalAmount: number;                   // total ₹

    createdOn: Date;
}

const milkBillSchema = new Schema<IMilkBill>({
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    fromDate: {
        type: Date,
        required: true
    },

    toDate: {
        type: Date,
        required: true
    },

    totalsInLitres: {
        type: Map,
        of: Number,
        required: true
    },

    totalsInAmount: {
        type: Map,
        of: Number,
        required: true
    },

    totalMilk: {
        type: Number,
        required: true
    },

    totalAmount: {
        type: Number,
        required: true
    },

    createdOn: {
        type: Date,
        required: true
    }
});

const MilkBillModel = model<IMilkBill>(
    "MilkBill",
    milkBillSchema
);

export default MilkBillModel;
