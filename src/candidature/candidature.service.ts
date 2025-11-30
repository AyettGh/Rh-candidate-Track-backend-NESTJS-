import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCandidatureDto } from './dto/create-candidature.dto';
import { UpdateCandidatureDto } from './dto/update-candidature.dto';
import { InjectModel } from '@nestjs/mongoose';
import { ICandidature } from './interface/interface.candidature';
import mongoose, { Model } from 'mongoose';
import { IOffer } from 'src/offer/Interface/interface.offer';
import { ICandidate } from 'src/candidate/interface/interface.candidate';

@Injectable()
export class CandidatureService {
  constructor(@InjectModel('candidature') private CandidatureModule:Model<ICandidature>,
  @InjectModel('offer') private OfferModule:Model<IOffer>,
  @InjectModel('user') private CandidateModule:Model<ICandidate>){}
  async createCandidature(createCandidatureDto: CreateCandidatureDto):Promise<ICandidature> {
   const newCandidature =await this.CandidatureModule.create(createCandidatureDto)
   const saveCandidature=await newCandidature.save() as ICandidature
   const offerData=await this.OfferModule.findById(createCandidatureDto.offer)
      if(offerData)
      {
        offerData.candidature.push(saveCandidature._id as mongoose.Types.ObjectId)
        const saveOffer=await offerData.save()
        console.log(saveOffer)
      }
      else {
        console.log(' not found')
      }
      const candidateData=await this.CandidateModule.findById(createCandidatureDto.candidate)
    if(candidateData){
      candidateData.candidature.push(saveCandidature._id as mongoose.Types.ObjectId)
      const saveCandidate=await candidateData.save()
      console.log(saveCandidate)
    }
      else{
        console.log('error')
      }

   return saveCandidature
  }

  async findAll():Promise<ICandidature[]> {
    const candidature=await this.CandidatureModule.find().populate('offer').populate('candidate')
    if (!candidature || candidature.length===0)
    {
      throw new NotFoundException('not found error')
    }
    return candidature
  }

  async findOne(id: string):Promise<ICandidature> {
    const candidature=await this.CandidatureModule.findById(id).exec()
    if (!candidature)
    {
      throw new NotFoundException('error not found')
    }
    return candidature
    
  }

  async update(id: string, updateCandidatureDto: UpdateCandidatureDto):Promise<ICandidature> {
    const candidature=await this.CandidatureModule.findByIdAndUpdate(id,updateCandidatureDto,{new:true}).exec()
    if(!candidature)
    {
      throw new NotFoundException('not found error')

    }
    return candidature
  }

  async remove(id: string):Promise<ICandidature> {
   const candidature=await this.CandidatureModule.findByIdAndDelete(id)
   if(!candidature)
   {
    throw new NotFoundException(`error this CandidatureId #${id} not found`)
   }

   const offer=await this.OfferModule.findById(candidature.offer)
   if(offer)
   {
     offer.candidature=offer.candidature.filter(offerId => offerId.toString() !== id)
     await offer.save()
     console.log("updaye category",offer)
   }
   else
   {
     console.log("not found")

   }

   const candidate=await this.CandidateModule.findById(candidature.candidate)
   if(candidate)
   {
     candidate.candidature.filter(idc=>idc.toString()!==id)
     await candidate.save()
     console.log(candidate)
   }
   else
   {
     console.log('error')
   }
   return candidature
  }
  async getCandidatureByCandidateId(id:string):Promise<ICandidature[]>
  {
    const candidature=await this.CandidatureModule.find({candidate:id}).populate({path:'offer' , populate:{
      path:"recruter"
    }}).populate('candidate')

      return candidature
  }

}
