import { Document, Types } from "mongoose";
import { User } from "src/user/entities/user.entity";
import { IUser } from "src/user/interface/interface.user";

export interface ICandidate extends IUser{
    readonly image:string
    readonly role:string
    readonly certification:Types.ObjectId[]
    readonly education:Types.ObjectId[]
    readonly skill:Types.ObjectId[]
    readonly experience:Types.ObjectId[]
    readonly   offer:Types.ObjectId[]
    readonly     candidature:Types.ObjectId[]
    interview:Types.ObjectId[]



}