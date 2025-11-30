import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document, Types } from "mongoose";

@Schema({timestamps:true})
export class Category extends Document {
    @Prop()
    name:string
    @Prop({type:[{type:mongoose.Schema.Types.ObjectId,ref:'offer'}]})
    offer:Types.ObjectId[]
    
}
export const CategorySchema=SchemaFactory.createForClass(Category);
