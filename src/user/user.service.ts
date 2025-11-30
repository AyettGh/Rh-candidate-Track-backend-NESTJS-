import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { IUser } from './interface/interface.user';
import { join } from 'path';

@Injectable()
export class UserService {
  constructor(@InjectModel("user") private userModule:Model<IUser>){}
  async create(createUserDto: CreateUserDto):Promise<IUser> {
    
    const newUser=await this.userModule.create(createUserDto)
    const saveUser=await newUser.save() as IUser
    return saveUser
  }

  async findAll():Promise<IUser[]> {
     const user=await this.userModule.find()
     if(!user || user.length===0)
     {
      throw new NotFoundException('error')
     }
     return user
  }

  async findOne(id: string):Promise<IUser> {
    const user=await this.userModule.findById(id)
    if(!user)
      {
       throw new NotFoundException('error')
      }
      return user
    
  }

  async update(id: string, updateUserDto: UpdateUserDto):Promise<IUser> {
    const user=await this.userModule.findByIdAndUpdate(id)
    if(!user)
      {
       throw new NotFoundException('error')
      }
      return user

  }

  async remove(id: string):Promise<IUser> {
    const user=await this.userModule.findByIdAndDelete(id)
    if(!user )
      {
       throw new NotFoundException('error')
      }
      return user
  }


  async findByEmail(email:string):Promise<IUser | null>{
    return this.userModule.findOne({email}).exec()
  }

  async VerificationCode(code:string,res:any):Promise<void>{
    try{
      const existingCode=await this.userModule.findOne({code})
      if(!existingCode)
      {
        return res.sendFile(join(__dirname+'../../../verifyMail/error.html'))
      }
      existingCode.code=""
      existingCode.verify=true
      await existingCode.save()
      return res.sendFile(join(__dirname+'../../../verifyMail/correct.html'))
    }
    catch(error)
    {
      return error
    }
  }


  async GetByEmail(email:string):Promise<IUser>
  {
    const user=await this.userModule.findOne({email})
    if (!user)
    {
      throw new NotFoundException("error")
    }
    return user
  }

  async UpdateToken(id:any,Token:string)
  {
    const update=await this.userModule.findOneAndUpdate(id,{refreshToken:Token},{new:true})
    if (!update)
    { 
      throw new NotFoundException("erorr")
    }
    return update
  }
}
