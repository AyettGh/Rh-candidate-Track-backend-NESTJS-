import { Document, Types } from "mongoose";

export interface IEducation extends Document{
    readonly title:string
    readonly institution:string
    readonly dateReception:Date
    readonly candidate:Types.ObjectId
}