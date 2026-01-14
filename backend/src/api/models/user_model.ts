import { model, Schema } from "mongoose";

export interface IUser {
    _id: string;
    fullname: string;
    email: string;
    password: string;
    createdOn: Date;
    updatedOn: Date
}

const userSchema = new Schema<IUser>({
    fullname: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    createdOn: { type: Date, required: true },
    updatedOn: { type: Date, required: true }
});

const UserModel = model('User', userSchema);
export default UserModel;