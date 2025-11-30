import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateExperienceDto } from './dto/create-experience.dto';
import { UpdateExperienceDto } from './dto/update-experience.dto';
import { IExperience } from './Interface/interface.experience';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model } from 'mongoose';
import { ICandidate } from 'src/candidate/interface/interface.candidate';

@Injectable()
export class ExperienceService {
  constructor(@InjectModel('experience') private ExperienceModule:Model<IExperience>
,@InjectModel('user') private CandidateModule:Model<ICandidate>
){}
 async create(createExperienceDto: CreateExperienceDto):Promise<IExperience> {
  const newExp=await new this.ExperienceModule(createExperienceDto)
  const saveExp=await newExp.save() as IExperience
  const candidateData=await this.CandidateModule.findById(createExperienceDto.candidate)
     if(candidateData){
       candidateData.experience.push(saveExp._id as mongoose.Types.ObjectId)
       const saveCandidate=await candidateData.save()
       console.log(saveCandidate)
     }
       else{
         console.log('error')
       }
  return saveExp
  }

  async findAll():Promise<IExperience[]> {
   const exp=await this.ExperienceModule.find()
   if(!exp || exp.length===0)
   {
    throw new NotFoundException('error')
   }
   return exp
  }

  async findOne(id: string):Promise<IExperience> {
    const exp=await this.ExperienceModule.findById(id)
    if(!exp)
    {
    throw new NotFoundException('error')
      
    }
    return exp
  }

  async update(id: string, updateExperienceDto: UpdateExperienceDto) {
    const exp=await this.ExperienceModule.findByIdAndUpdate(id,updateExperienceDto,{new:true})
    if(!exp)
    {
    throw new NotFoundException('error')
      
    }
    return exp 
   }

  async remove(id: string) {
    const exp=await this.ExperienceModule.findByIdAndDelete(id)
    if(!exp)
    {
    throw new NotFoundException('error')
      
    }
    const candidate=await this.CandidateModule.findById(exp.candidate)
    if(candidate)
    {
      candidate.experience.filter(idc=>idc.toString()!==id)
      await candidate.save()
      console.log(candidate)
    }
    else
    {
      console.log('error')
    }


    return exp
    }
}
