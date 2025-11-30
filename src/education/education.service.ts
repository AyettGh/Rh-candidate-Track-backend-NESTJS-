import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEducationDto } from './dto/create-education.dto';
import { UpdateEducationDto } from './dto/update-education.dto';
import { InjectModel } from '@nestjs/mongoose';
import { IEducation } from './Interface/interface.education';
import mongoose, { Model } from 'mongoose';
import { ICandidate } from 'src/candidate/interface/interface.candidate';

@Injectable()
export class EducationService {
  constructor(@InjectModel('education') private EducationModule:Model<IEducation>
,@InjectModel('user') private CandidateModule:Model<ICandidate>

){}
  async create(createEducationDto: CreateEducationDto):Promise<IEducation> {
     const newEducation=await new this.EducationModule(createEducationDto)
     const saveEducation=await newEducation.save() as IEducation


     const candidateData=await this.CandidateModule.findById(createEducationDto.candidate)
     if(candidateData){
       candidateData.education.push(saveEducation._id as mongoose.Types.ObjectId)
       const saveCandidate=await candidateData.save()
       console.log(saveCandidate)
     }
       else{
         console.log('error')
       }
 
     return saveEducation
  }

  async findAll():Promise<IEducation[]> {
    const education=await this.EducationModule.find()
    if (!education || education.length===0)
    {
      throw new NotFoundException('error')
    }
    return education
  }

  async findOne(id: string):Promise<IEducation> {
    const education=await this.EducationModule.findById(id).exec()
    if (!education)
      {
        throw new NotFoundException('error')
      }
      return education
  }

  async update(id: string, updateEducationDto: UpdateEducationDto) {
    const education=await this.EducationModule.findByIdAndUpdate(id,updateEducationDto,{new:true}).exec()
    if (!education)
      {
        throw new NotFoundException('error')
      }
      return education
    }

  async remove(id: string) {
    const education=await this.EducationModule.findByIdAndDelete(id).exec()
    if (!education)
      {
        throw new NotFoundException('error')
      }
      const candidate=await this.CandidateModule.findById(education.candidate)
    if(candidate)
    {
      candidate.education.filter(idc=>idc.toString()!==id)
      await candidate.save()
      console.log(candidate)
    }
    else
    {
      console.log('error')
    }

      return education
  }
}
