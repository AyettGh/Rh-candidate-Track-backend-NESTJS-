import { Document, Types } from "mongoose";


export interface IEntretienDetails {
    readonly lieu:string
    readonly meetingLink:string
    readonly notes:string

}

export interface IInterviewEvent extends Document{
    readonly dateDebut:Date
    readonly dateFin:Date
    readonly resultat:string
    readonly type:string
    readonly details:IEntretienDetails
    candidature:Types.ObjectId

}
