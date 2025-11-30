import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCertificationDto } from './dto/create-certification.dto';
import { UpdateCertificationDto } from './dto/update-certification.dto';
import { InjectModel } from '@nestjs/mongoose';
import { ICertification } from './Interface/interface.certification';
import mongoose, { Model } from 'mongoose';
import { ICandidate } from 'src/candidate/interface/interface.candidate';

@Injectable()
export class CertificationService {
  constructor(@InjectModel('certification') private CertificationModule:Model<ICertification>,
@InjectModel('user') private CandidateModule:Model<ICandidate>
){}
  async create(createCertificationDto: CreateCertificationDto):Promise<ICertification> {
    const newCertification=await this.CertificationModule.create(createCertificationDto)
    const savedCertification=await newCertification.save() as ICertification

    const candidateData=await this.CandidateModule.findById(createCertificationDto.candidate)
    if(candidateData){
      candidateData.certification.push(savedCertification._id as mongoose.Types.ObjectId)
      const saveCandidate=await candidateData.save()
      console.log(saveCandidate)
    }
      else{
        console.log('error')
      }


    return savedCertification
  }

  async findAll():Promise<ICertification[]> {
    const certification=await this.CertificationModule.find()
    if(!certification || certification.length===0)
    {
      throw new NotFoundException('error')
    }
    return certification
  }

  async findOne(id: string):Promise<ICertification> {
    const certification=await this.CertificationModule.findById(id).exec()
    if(!certification)
    {
      throw new NotFoundException('error')
    }
    return certification
  }

  async update(id: string, updateCertificationDto: UpdateCertificationDto):Promise<ICertification> {
    const certification=await this.CertificationModule.findByIdAndUpdate(id,updateCertificationDto,{new:true}).exec()
    if(!certification)
    {
      throw new NotFoundException('error')
    }
    return certification
  }

  async remove(id: string):Promise<ICertification> {
    const certification=await this.CertificationModule.findByIdAndDelete(id).exec()
    if(!certification)
    {
      throw new NotFoundException('error')
    }

    const candidate=await this.CandidateModule.findById(certification.candidate)
    if(candidate)
    {
      candidate.certification.filter(idc=>idc.toString()!==id)
      await candidate.save()
      console.log(candidate)
    }
    else
    {
      console.log('error')
    }


    return certification
  }
}
