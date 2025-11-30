import { IsNotEmpty, IsString } from "class-validator";
import { Types } from "mongoose";

export class CreateSkillDto {
    @IsString()
    @IsNotEmpty()
    title:string
    @IsString()
    @IsNotEmpty()
    description:string
    @IsString()
    @IsNotEmpty()
    level:string
    candidate:Types.ObjectId
}
