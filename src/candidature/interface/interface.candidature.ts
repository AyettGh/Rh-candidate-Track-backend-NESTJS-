import { Document, Types } from "mongoose"

export interface ICandidature extends Document{
    readonly cv:string
    readonly motivationLetter:string
    readonly status:string
    readonly datePost:Date
    readonly offer:Types.ObjectId
    readonly     candidate:Types.ObjectId
    interview:Types.ObjectId[]


}