import { IsEmail, IsNotEmpty, IsNumber, IsString } from "class-validator"

/* eslint-disable prettier/prettier */
export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    firstName:string
    @IsString()
    @IsNotEmpty()
    lastName:string
    @IsString()
    @IsNotEmpty()
    email:string
    @IsString()
    @IsNotEmpty()
    adresse:string
    @IsNumber()
    @IsNotEmpty()
    phoneNumber:number
    @IsString()
    @IsNotEmpty()
    password:string
    code:string
    verify:boolean
    refreshToken:string

}
