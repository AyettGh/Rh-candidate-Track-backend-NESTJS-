import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateRecruterDto } from './dto/create-recruter.dto';
import { UpdateRecruterDto } from './dto/update-recruter.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { IRecruter } from './interface/interface.recruter';
import { identity, Subject } from 'rxjs';
import { MailerService } from '@nestjs-modules/mailer';
import * as crypto from "crypto"
import { text } from 'stream/consumers';
@Injectable()
export class RecruterService {
  constructor(@InjectModel('user') private RecruterModule:Model<IRecruter>,
private mailService:MailerService){}

    async generateCode():Promise<String>{
      return crypto.randomBytes(3).toString('hex').toUpperCase()
    }
    


  async create(createRecruterDto: CreateRecruterDto):Promise<IRecruter> {
    const code=await this.generateCode()
    const newRec=await new this.RecruterModule({...createRecruterDto,role:"recruter",code})
    const mailOption={
      from:`"adelejennifer5@gmail.com`,
      to:createRecruterDto.email,
      Subject:`Verify email for rec`,
      text:`your code ${code}`,
      html:`<p>your code us:<strong><a href=http://localhost:3000/user/verify/${code}>${code}</a></strong> </p>`
    }
    await this.mailService.sendMail(mailOption)
    const saveRec= await newRec.save() as IRecruter
    return saveRec
  }

  async findAll():Promise<IRecruter[]> {
    const rec=await this.RecruterModule.find({role:"recruter"})
    if (!rec || rec.length===0)
    {
      throw new NotFoundException('error')
    }
    return rec
  }

  async findOne(id: string):Promise<IRecruter> {
    const rec=await this.RecruterModule.findById(id).populate("offer").exec()
    if (!rec )
      {
        throw new NotFoundException('error')
      }
      return rec
  }

 async update(id: string, updateRecruterDto: UpdateRecruterDto):Promise<IRecruter> {
  const rec=await this.RecruterModule.findByIdAndUpdate(id,updateRecruterDto,{new:true}).exec()
  if (!rec )
    {
      throw new NotFoundException('error')
    }
    return rec
  }

  async remove(id: string):Promise<IRecruter> {
    const rec=await this.RecruterModule.findByIdAndDelete(id).exec()
    if (!rec )
      {
        throw new NotFoundException('error')
      }
      return rec
  }
}
