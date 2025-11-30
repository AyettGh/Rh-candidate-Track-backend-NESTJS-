import { Document, Types } from "mongoose";

export interface IExperience extends Document{

    readonly title:string

    readonly description:string

    readonly company:string

    readonly role:string

    readonly dateStart:Date

    readonly dateEnd:Date
    readonly candidate:Types.ObjectId

}