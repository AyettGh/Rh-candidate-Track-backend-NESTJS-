import { IsNotEmpty, IsString, MaxLength } from "class-validator";
import { Types } from "mongoose";

export class CreateCategoryDto {
    @IsString()
    @MaxLength(30)
    @IsNotEmpty()
    name:string
    offer:Types.ObjectId[]
}
