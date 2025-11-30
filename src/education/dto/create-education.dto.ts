import { IsDate, IsNotEmpty, IsString } from "class-validator";
import { Types } from "mongoose";

export class CreateEducationDto {
    @IsString()
    @IsNotEmpty()
    title:string
    @IsString()
    @IsNotEmpty()
    institution:string
    @IsDate()
    dateReception:Date
    candidate:Types.ObjectId
}
