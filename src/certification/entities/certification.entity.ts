import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document, Types } from "mongoose";
@Schema({timestamps:true})
export class Certification extends Document{
    @Prop()
    name:string
    @Prop()
    company:string
    @Prop()
    description:string
    @Prop()
    dateReception:Date
    @Prop({type:mongoose.Schema.Types.ObjectId,ref:'user'})
    candidate:Types.ObjectId
}
export const CertificationSchema=SchemaFactory.createForClass(Certification)
