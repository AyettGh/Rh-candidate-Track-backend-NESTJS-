import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateSkillDto } from './dto/create-skill.dto';
import { UpdateSkillDto } from './dto/update-skill.dto';
import { InjectModel } from '@nestjs/mongoose';
import { ISkill } from './Interface/interface.skill';
import mongoose, { Model } from 'mongoose';
import { ICandidate } from 'src/candidate/interface/interface.candidate';

@Injectable()
export class SkillService {
  constructor(@InjectModel('skill') private SkillModule : Model<ISkill>
  ,@InjectModel('user') private CandidateModule:Model<ICandidate>
) {}

  async create(createSkillDto: CreateSkillDto):Promise<ISkill> {
    const newSkill=await new this.SkillModule(createSkillDto)
    const saveSkill=await newSkill.save() as ISkill
    const candidateData=await this.CandidateModule.findById(createSkillDto.candidate)
     if(candidateData){
       candidateData.skill.push(saveSkill._id as mongoose.Types.ObjectId)
       const saveCandidate=await candidateData.save()
       console.log(saveCandidate)
     }
       else{
         console.log('error')
       }
    return saveSkill
  }
  async findAll():Promise<ISkill[]> {
    const skill=await this.SkillModule.find()
    if(!skill || skill.length===0)
    {
      throw new NotFoundException('error')
    }
    return skill
  }

  async findOne(id: string):Promise<ISkill> {
    const skill=await this.SkillModule.findById(id).exec()
    if (!skill)
    {
      throw new NotFoundException('error')

    }
    return skill
  }

  async update(id: string, updateSkillDto: UpdateSkillDto):Promise<ISkill> {
    const skill =await this.SkillModule.findByIdAndUpdate(id,updateSkillDto,{new:true})
    if(!skill)
    {
      throw new NotFoundException('error')
    }
    return skill
  }

  async remove(id: string):Promise<ISkill> {
    const skill=await this.SkillModule.findByIdAndDelete(id)
    if (!skill)
    {
      throw new NotFoundException('error')
    }

    const candidate=await this.CandidateModule.findById(skill.candidate)
    if(candidate)
    {
      candidate.skill.filter(idc=>idc.toString()!==id)
      await candidate.save()
      console.log(candidate)
    }
    else
    {
      console.log('error')
    }
    return skill
  }
}
