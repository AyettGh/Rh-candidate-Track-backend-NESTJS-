import { IsDate, IsNotEmpty, IsString } from "class-validator";
import { Types } from "mongoose";

export class CreateCertificationDto {
    @IsString()
    @IsNotEmpty()
    name:string
    @IsString()
    @IsNotEmpty()
    company:string
    @IsString()
    @IsNotEmpty()
    description:string
    @IsDate()
    @IsNotEmpty()
    dateReception:Date
    candidate:Types.ObjectId

}
