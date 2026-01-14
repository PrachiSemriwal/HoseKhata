import { Router } from "express";
import { Types } from "mongoose";
import UserModel, { IUser } from "../models/user_model";
import { FailureResponse, SuccessResponse } from "../../utils/api_response.util";
import bcrypt from "bcryptjs";

export default function UserRoutes() {
    const router = Router();

    router.get("/:id", async function(req, res) {
        try {
            const id = req.params.id;
            if(!Types.ObjectId.isValid(id)) throw "invalid user id";

            const user = await UserModel.findById(id);
            if(!user) throw "user not found";

            SuccessResponse(res, user);
        }
        catch(ex) {
            FailureResponse(res, ex);
        }
    });

    router.post("/create", async function(req, res) {
        try {
            const data: Partial<IUser> = req.body;

            if(!data.fullname) throw "fullName is required";
            if(!data.email) throw "email is required";
            if(!data.password) throw "password is required";
            
            delete data._id;
            data.createdOn = new Date();
            data.updatedOn = new Date();

            // Hashing the password
            data.password = bcrypt.hashSync(data.password);

            const newUser = new UserModel(data);
            await newUser.save();

            SuccessResponse(res, newUser, "user created");
        }
        catch(ex) {
            FailureResponse(res, ex);
        }
    });

    router.post("/login", async function(req, res) {
        try {
            const data: Partial<IUser> = req.body;

            if(!data.email) throw "email is required";
            if(!data.password) throw "password is required";

            const user = await UserModel.findOne({ email: data.email });
            if(!user) throw "user not found";
            
            if(!bcrypt.compareSync(data.password, user.password)) throw "incorrect email or password";

            SuccessResponse(res, user, "logged in successfully");
        }
        catch(ex) {
            FailureResponse(res, ex);
        }
    });

    return router;
}