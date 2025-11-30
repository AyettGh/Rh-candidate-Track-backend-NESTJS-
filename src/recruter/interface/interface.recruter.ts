import { Document, Types } from "mongoose";
import { IUser } from "src/user/interface/interface.user";

export interface IRecruter extends IUser{
    readonly company:string
    readonly role:string
    readonly offer:Types.ObjectId[]
     file:string
}