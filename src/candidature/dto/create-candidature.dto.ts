import { IsDate, IsNotEmpty, IsString, MaxLength } from "class-validator";
import { Types } from "mongoose";

export class CreateCandidatureDto {
    @IsString()
    cv:string
    @IsString()
    motivationLetter:string
    @IsString()
    status:string
    @IsDate()
    @IsNotEmpty()
    datePost:Date
    offer:Types.ObjectId
    candidate:Types.ObjectId
    interview:Types.ObjectId[]

}
