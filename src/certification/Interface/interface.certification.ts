import { IsNotEmpty, IsString } from "class-validator";
import { Document, Types } from "mongoose";

export interface ICertification extends Document{
    readonly name:string
    readonly company:string
    readonly description:string
    readonly dateReception:Date
    readonly candidate:Types.ObjectId


}