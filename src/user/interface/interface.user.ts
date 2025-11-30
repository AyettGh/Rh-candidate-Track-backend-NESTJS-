import { Document } from "mongoose"

export interface IUser extends Document{
    readonly  firstName:string
    readonly lastName:string
    readonly email:string
    readonly adresse:string
    readonly phoneNumber:number
     password:string
    code:string
    verify:boolean
    refreshToken:string

}