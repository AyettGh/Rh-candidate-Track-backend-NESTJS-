/* eslint-disable prettier/prettier */
import { Prop, Schema ,SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document, Types } from "mongoose";
@Schema({timestamps:true})
export class Offer extends Document{
    @Prop()
    title:string
    @Prop()
    description:string
    @Prop()
    exigence:string
    @Prop()
    salary:number
    @Prop()
    localisation:string
    @Prop()
    dateFin:Date
    @Prop()
    status:string
    @Prop({type:mongoose.Schema.Types.ObjectId,ref:'category'})
    category:Types.ObjectId
    @Prop({type:[{type:mongoose.Schema.Types.ObjectId,ref:'candidature'}]})
    candidature:Types.ObjectId[]
  
    @Prop({type:mongoose.Schema.Types.ObjectId,ref:'user'})
    recruter:Types.ObjectId

}
export const OfferSchema=SchemaFactory.createForClass(Offer)//create modele dans la bd