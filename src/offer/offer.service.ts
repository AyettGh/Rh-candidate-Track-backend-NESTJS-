
import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOfferDto } from './dto/create-offer.dto';
import { UpdateOfferDto } from './dto/update-offer.dto';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model } from 'mongoose';
import { IOffer } from './Interface/interface.offer';
import { isNotEmpty } from 'class-validator';
import { ICategory } from 'src/category/Interface/interface.category';
import { ICandidate } from 'src/candidate/interface/interface.candidate';
import { IRecruter } from 'src/recruter/interface/interface.recruter';

@Injectable()
export class OfferService {
  constructor(
    @InjectModel('offer') private OfferModule:Model<IOffer>,
  @InjectModel('category') private CategoryModule:Model<ICategory>,
@InjectModel('user') private RecruterModule:Model<IRecruter>

){}
//create new offer
  async createOffer(createOffer: CreateOfferDto):Promise<IOffer>{
      const newOffer=await new this.OfferModule(createOffer)
      const saveOffer=await newOffer.save() as IOffer


      const categoryData=await this.CategoryModule.findById(createOffer.category)
      if(categoryData)
      {
        categoryData.offer.push(saveOffer._id as mongoose.Types.ObjectId)
        const saveCategory=await categoryData.save()
        console.log('save category',saveCategory)
      }
      else {
        console.log('category not found')
      }
      
  
        const recruterData=await this.RecruterModule.findById(createOffer.recruter)
        if(recruterData){
          recruterData.offer.push(saveOffer._id as mongoose.Types.ObjectId)
          const saveRec=await recruterData.save()
          console.log(saveRec)
        }
          else{
            console.log('error')
          }

      return saveOffer
  }

  async findAllOffer():Promise<IOffer[]> {
      const offerList=await this.OfferModule.find().populate('category').populate('recruter')
      if (!offerList || offerList.length===0){
        throw new NotFoundException('Offer not found')
      }

      return offerList
    }
  

  async findOneByIdOffer(id: string):Promise<IOffer>{
     const offerById=await this.OfferModule.findById(id).populate("candidature").populate('category').populate('recruter').exec()
     if(!offerById){
      throw new NotFoundException('Offer not found')
    }     
     return offerById
  }

  async updateOffer(id: string, updateOfferDto: UpdateOfferDto):Promise<IOffer> {
    const offer=await this.OfferModule.findByIdAndUpdate(id,updateOfferDto,{new:true}).exec()
    
    if(!offer)
    {
      throw new NotFoundException(`offer ${id} not found to be updated`)
    }
    return offer
    
  }

  async removeOffer(id: string):Promise<IOffer> {
    const offer =await this.OfferModule.findByIdAndDelete(id);
  
    if(!offer)
    {
      throw new NotFoundException('offer not found to be deleted')
    }

    const category=await this.CategoryModule.findById(offer.category)
    if(category)
    {
      category.offer=category.offer.filter(offerId => offerId.toString() !== id)
      await category.save()
      console.log("updaye category",category)
    }
    else
    {
      console.log("not found")

    }
   
    const recruter=await this.RecruterModule.findById(offer.recruter)
    if(recruter)
    {
      recruter.offer.filter(idc=>idc.toString()!==id)
      await recruter.save()
      console.log(recruter)
    }
    else
    {
      console.log('error')
    }

    return offer
  }
  async getOfferByRecruterId(id:string):Promise<IOffer[]>
  {
    const offer=await this.OfferModule.find({recruter:id}).populate('recruter')

      return offer
  }

 
}
