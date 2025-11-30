import { Document, Types } from "mongoose"

export interface ISkill extends Document{
    readonly title:string
    readonly description:string
    readonly level:string
    readonly candidate:Types.ObjectId
}