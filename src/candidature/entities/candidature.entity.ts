import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document, Types } from "mongoose";

@Schema({timestamps:true})

export class Candidature extends Document {
    @Prop()
    cv:string
    @Prop()
    motivationLetter:string
    @Prop()
    status:string
    @Prop({ default: Date.now })
    datePost:Date
    @Prop({type:mongoose.Schema.Types.ObjectId,ref:'offer'})
    offer:Types.ObjectId
    @Prop({type:mongoose.Schema.Types.ObjectId,ref:'user'})
    candidate:Types.ObjectId
    @Prop({type:[{type:mongoose.Schema.Types.ObjectId,ref:'interview-event'}]})
    interview:Types.ObjectId[]
    
}
export const CandidatureSchema=SchemaFactory.createForClass(Candidature);

