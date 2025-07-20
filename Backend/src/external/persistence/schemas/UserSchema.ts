import mongoose from "mongoose";
import { User } from "../../../core/domain/entities/User.js";

const UserSchema = new mongoose.Schema<User>(
    {
    name:{
        type:String,
         required:true
        },
    email:{
        type:String,
         required:true,
         unique:true
        },
    password:{
        type:String, 
        required:true
    },
    isActive:{
        type:Boolean,
        default:true,
    }
},{ timestamps:true }
);

export const UserModel = mongoose.model<User>("User",UserSchema);
