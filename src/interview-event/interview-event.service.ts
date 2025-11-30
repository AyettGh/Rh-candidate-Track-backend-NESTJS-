import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateInterviewEventDto } from './dto/create-interview-event.dto';
import { UpdateInterviewEventDto } from './dto/update-interview-event.dto';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model } from 'mongoose';
import { IInterviewEvent } from './interface/interface.interview';
import { ICandidate } from 'src/candidate/interface/interface.candidate';
import { Candidate } from 'src/candidate/entities/candidate.entity';
import { Candidature } from 'src/candidature/entities/candidature.entity';
import { Types } from 'mongoose';

@Injectable()
export class InterviewEventService {
  constructor(@InjectModel('interviewEvent') private InterviewEventModule:Model<IInterviewEvent>,
  @InjectModel('candidature') private CandidatureModule:Model<Candidature>

){}
 async create(createInterviewEventDto: CreateInterviewEventDto):Promise<IInterviewEvent> {
  const newExp=await new this.InterviewEventModule(createInterviewEventDto)
  const saveExp=await newExp.save() as IInterviewEvent
  const candidatureData=await this.CandidatureModule.findById(createInterviewEventDto.candidature)
    if(candidatureData){
      candidatureData.interview.push(saveExp._id as mongoose.Types.ObjectId)
      const saveCandidate=await candidatureData.save()
      console.log(saveCandidate)
    }
      else{
        console.log('error')
      }

  return saveExp
  }

  async findAll():Promise<IInterviewEvent[]> {
   const exp=await this.InterviewEventModule.find().populate("candidature")
   if(!exp || exp.length===0)
   {
    throw new NotFoundException('error')
   }
   return exp
  }

  async findOne(id: string):Promise<IInterviewEvent> {
    const exp=await this.InterviewEventModule.findById(id)
    if(!exp)
    {
    throw new NotFoundException('error')
      
    }
    return exp
  }

  async update(id: string, updateInterviewEventDto: UpdateInterviewEventDto) {
    const exp=await this.InterviewEventModule.findByIdAndUpdate(id,updateInterviewEventDto,{new:true})
    if(!exp)
    {
    throw new NotFoundException('error')
      
    }
    return exp 
   }

  async remove(id: string) {
    const exp=await this.InterviewEventModule.findByIdAndDelete(id)
    if(!exp)
    {
    throw new NotFoundException('error')
      
    }
    const candidate=await this.CandidatureModule.findById(exp.candidature)
   if(candidate)
   {
     candidate.interview.filter(idc=>idc.toString()!==id)
     await candidate.save()
     console.log(candidate)
   }
   else
   {
     console.log('error')
   }
    return exp
    }

 /*    async getInterviewByCandidateId(candidatId: string): Promise<IInterviewEvent[]> {
      const interviews = await this.InterviewEventModule
        .find()
        .populate('candidature');
    
      console.log('📦 Résultat après populate candidature:', interviews);
    
      const filtered = interviews.filter(interview => {
        const candidature: any = interview.candidature;
        console.log("🔎 Candidature:", candidature);
    
        // Comparer ObjectId à string avec toString()
        return candidature?.candidate?.toString() === candidatId;
      });
    
      console.log('🎯 Interviews filtrés :', filtered.length);
      return filtered;
    } */
    
      async getInterviewByCandidateId(candidateId: string): Promise<IInterviewEvent[]> {
        return this.InterviewEventModule
          .find()
          .populate({
            path: 'candidature',
            match: { candidate: new Types.ObjectId(candidateId) }
          })
          .then(interviews => interviews.filter(i => i.candidature !== null));
      }
    
    
    
    
    
    
    
}
