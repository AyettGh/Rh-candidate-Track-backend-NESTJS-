import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document, Types } from "mongoose";
@Schema({timestamps:true})
export class Experience extends Document {

    @Prop()
    title:string
    @Prop()
    description:string
    @Prop()
    company:string
    @Prop()
    role:string
    @Prop()
    dateStart:Date
    @Prop()
    dateEnd:Date
    @Prop({type:mongoose.Schema.Types.ObjectId,ref:'user'})
    candidate:Types.ObjectId

}
export const ExperienceSchema=SchemaFactory.createForClass(Experience)
