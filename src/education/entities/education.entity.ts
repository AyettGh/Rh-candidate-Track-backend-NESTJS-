import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document, Types } from "mongoose";
@Schema({timestamps:true})
export class Education extends Document{

    @Prop()
    title:string
    @Prop()
    institution:string
    @Prop()
    dateReception:Date
    @Prop({type:mongoose.Schema.Types.ObjectId,ref:'user'})
    candidate:Types.ObjectId
}
export const EducationSchema=SchemaFactory.createForClass(Education)