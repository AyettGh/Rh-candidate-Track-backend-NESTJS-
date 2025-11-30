import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCandidateDto } from './dto/create-candidate.dto';
import { UpdateCandidateDto } from './dto/update-candidate.dto';
import { ICandidate } from './interface/interface.candidate';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as crypto from 'crypto'
import { MailerService } from '@nestjs-modules/mailer';
import { Subject } from 'rxjs';

@Injectable()
export class CandidateService {
  constructor(@InjectModel('user') private CandidateModule:Model<ICandidate>,
  private mailerService:MailerService

){}

  //generation de code automatiquue
  async generateCode():Promise<string>
  {
    return crypto.randomBytes(3).toString('hex').toUpperCase()
  }
  async create(createCandidateDto: CreateCandidateDto):Promise<ICandidate> {

//add the code here 
    const code=await this.generateCode()


    const newCan=await new this.CandidateModule({...createCandidateDto , role:'candidate',code:code})
    //envoi de mail de verification
    const mailOption={
      from:`"adelejennifer5@gmail.com"`,
      to:createCandidateDto.email,
      Subject:`verify you mail adress`,
      text:`your code is :${code}`,
      html:`<p>your code us:<strong><a href=http://localhost:3000/user/verify/${code}>${code}</a></strong> </p>`
    }
    await this.mailerService.sendMail(mailOption)
    const saveCan=await newCan.save() as ICandidate
    return saveCan
  }

  async findAll():Promise<ICandidate[]> {
    const can=await this.CandidateModule.find({role:"candidate"})
    if (!can || can.length===0)
    {
      throw new NotFoundException('error')
    }
    return can
  }

  async findOne(id: string):Promise<ICandidate> {
    const can =await this.CandidateModule.findById(id).populate("education").populate("certification").populate("skill").populate("experience").populate("candidature").exec()
    if (!can)
      {
        throw new NotFoundException('error')
      }
      return can 
  }

  async update(id: string, updateCandidateDto: UpdateCandidateDto):Promise<ICandidate> {
    const can =await this.CandidateModule.findByIdAndUpdate(id,updateCandidateDto,{new:true})
    if(!can)
    {
      throw new NotFoundException('error')
    }
    return can
  }

  async remove(id: string):Promise<ICandidate> {
    const can= await this.CandidateModule.findByIdAndDelete(id)
    if(!can)
      {
        throw new NotFoundException('error')
      }
      return can
  }
}
