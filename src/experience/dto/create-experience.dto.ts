import { IsDate, IsNotEmpty, IsString } from "class-validator";
import { Types } from "mongoose";

export class CreateExperienceDto {
    @IsString()
    @IsNotEmpty()
    title:string
    @IsString()
    @IsNotEmpty()
    description:string
    @IsString()
    @IsNotEmpty()
    company:string
    @IsString()
    @IsNotEmpty()
    role:string
    @IsDate()
    @IsNotEmpty()
    dateDebut:Date
    @IsDate()
    @IsNotEmpty()
    dateEnd:Date
    candidate:Types.ObjectId
}
