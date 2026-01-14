import { Schema, model, Types } from "mongoose";

export interface IMilkEntry {
    _id: string;
    user: Types.ObjectId;
    date: Date;
    pricePerLitre: number;
    quantities: Map<string, number>; // memberName -> litres
    createdOn: Date;
    updatedOn: Date;
}

const milkEntrySchema = new Schema<IMilkEntry>({
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    date: {
        type: Date,
        required: true
    },

    pricePerLitre: {
        type: Number,
        required: true
    },

    quantities: {
        type: Map,
        of: Number,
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

const MilkEntryModel = model<IMilkEntry>(
    "MilkEntry",
    milkEntrySchema
);

export default MilkEntryModel;
