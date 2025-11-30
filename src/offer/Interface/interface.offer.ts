import { Document, Types } from "mongoose"
export interface IOffer extends Document{
    readonly title:string
    readonly description:string
    readonly exigence:string
    readonly salary:number
    readonly localisation:string
    readonly dateFin:Date
    readonly status:string
    category:Types.ObjectId
    candidature:Types.ObjectId[]
    candidate:Types.ObjectId[]
    recruter:Types.ObjectId

}