import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document, Types } from "mongoose";
import { timestamp } from "rxjs";
import { User } from "src/user/entities/user.entity";
@Schema({timestamps:true})
export class Recruter extends User{
   @Prop()
   company:string 
   role:string
   @Prop({type:[{type:mongoose.Schema.Types.ObjectId,ref:'offer'}]})
   offer:Types.ObjectId[]
   @Prop()
   file:string
}
export const RecruterSchema=SchemaFactory.createForClass(Recruter)
