import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ICategory } from './Interface/interface.category';

@Injectable()
export class CategoryService {
  constructor(@InjectModel('category') private CategoryModule:Model<ICategory>){}
  async createCategory(createCategoryDto: CreateCategoryDto):Promise<ICategory> {
   const newCategory =await this.CategoryModule.create(createCategoryDto)
   const saveCategory=await newCategory.save() as ICategory
   return saveCategory
  }

  async findAll():Promise<ICategory[]> {
    const categoryList=await this.CategoryModule.find()
    if (!categoryList || categoryList.length===0)
    {
      throw new NotFoundException('not found error')
    }
    return categoryList
  }

  async findOne(id: string):Promise<ICategory> {
    const categoryById=await this.CategoryModule.findById(id).populate({
      path:"offer",
      populate:{
        path:'category',
        model:"category"
      }
    })
    if (!categoryById)
    {
      throw new NotFoundException('error not found')
    }
    return categoryById
    
  }

  async update(id: string, updateCategoryDto: UpdateCategoryDto):Promise<ICategory> {
    const category=await this.CategoryModule.findByIdAndUpdate(id,updateCategoryDto,{new:true}).exec()
    if(!category)
    {
      throw new NotFoundException('not found error')

    }
    return category
  }

  async remove(id: string):Promise<ICategory> {
   const category=await this.CategoryModule.findByIdAndDelete(id)
   if(!category)
   {
    throw new NotFoundException(`error this categoryId #${id} not found`)
   }
   return category
  }

}
