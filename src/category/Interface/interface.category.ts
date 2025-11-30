import { Document, Types } from "mongoose"

export interface ICategory extends Document{
    readonly name:string
    offer:Types.ObjectId[]
}