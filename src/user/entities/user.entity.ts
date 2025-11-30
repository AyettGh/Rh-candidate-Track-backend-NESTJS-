import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";
import * as argon2 from "argon2";
@Schema({timestamps:true,discriminatorKey:'role'})
export class User extends Document {

    @Prop()
    firstName:string
    @Prop()
    lastName:string
    @Prop({ unique: true, required: true })
    email:string
    @Prop()
    adresse:string
    @Prop()
    phoneNumber:number
    @Prop()
    password:string
    @Prop()
    code?:string
    @Prop({default:false})
    verify?:boolean
    @Prop()

    refreshToken:string

}
export const UserSchema=SchemaFactory.createForClass(User).pre(
    "save",
    async function () {
        if (this.isModified("password")){
            this.password=await argon2.hash(this.password)
        } 
    }

)