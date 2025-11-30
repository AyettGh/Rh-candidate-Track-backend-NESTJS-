import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document, Types } from "mongoose";
import { ref } from "process";
import { User } from "src/user/entities/user.entity";

@Schema({timestamps:true})
export class Candidate extends User{
    @Prop()
    image:string


    role:string;

    @Prop({type:[{type:mongoose.Schema.Types.ObjectId,ref:'certification'}]})
    certification:Types.ObjectId[]
    @Prop({type:[{type:mongoose.Schema.Types.ObjectId,ref:'education'}]})
    education:Types.ObjectId[]
    @Prop({type:[{type:mongoose.Schema.Types.ObjectId,ref:'skill'}]})
    skill:Types.ObjectId[]
    @Prop({type:[{type:mongoose.Schema.Types.ObjectId,ref:'experience'}]})
    experience:Types.ObjectId[]
    @Prop({type:[{type:mongoose.Schema.Types.ObjectId,ref:'interview-event'}]})
    interview:Types.ObjectId[]
    @Prop({type:[{type:mongoose.Schema.Types.ObjectId,ref:'candidature'}]})
    candidature:Types.ObjectId[]
   
}
export const CandidateSchema=SchemaFactory.createForClass(Candidate)
