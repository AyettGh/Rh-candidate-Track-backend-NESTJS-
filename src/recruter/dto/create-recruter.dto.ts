import { IsNotEmpty, IsString } from "class-validator";
import { Types } from "mongoose";
import { CreateUserDto } from "src/user/dto/create-user.dto";

export class CreateRecruterDto extends CreateUserDto  {
    @IsString()
    file:string
    @IsString()
    @IsNotEmpty()
    company:string
    @IsString()
    @IsNotEmpty()
    role:string
    offer:Types.ObjectId[]
}
