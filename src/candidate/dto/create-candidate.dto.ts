import { IsNotEmpty, IsString } from "class-validator";
import { Types } from "mongoose";
import { CreateUserDto } from "src/user/dto/create-user.dto";

export class CreateCandidateDto extends CreateUserDto{
    @IsString()
    @IsNotEmpty()
    image:string
    @IsString()
    @IsNotEmpty()
    role:string

    certification:Types.ObjectId[]
     education:Types.ObjectId[]
     skill:Types.ObjectId[]
     experience:Types.ObjectId[]
     offer:Types.ObjectId[]
     candidature:Types.ObjectId[]
    interview:Types.ObjectId[]



}
