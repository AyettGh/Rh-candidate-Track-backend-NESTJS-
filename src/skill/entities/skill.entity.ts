import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document, Types } from "mongoose";
@Schema({timestamps:true})

export class Skill extends Document{
    @Prop()
    title:string
    @Prop()
    description:string
    @Prop()
    level:string
    @Prop({type:mongoose.Schema.Types.ObjectId,ref:'user'})
    candidate:Types.ObjectId

}
export const SkillSchema=SchemaFactory.createForClass(Skill)
