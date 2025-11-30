import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus, Res } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { response } from 'express';

@Controller('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Post()
  async create(@Res() response,@Body() createCategoryDto: CreateCategoryDto) {
    try {
      const category=await this.categoryService.createCategory(createCategoryDto)
      return response.status(HttpStatus.ACCEPTED).json(category)
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'failed '+error})
    }

  }

  @Get()
  async findAll(@Res() response) {
      try {
        const category=await this.categoryService.findAll()
        return response.status(HttpStatus.ACCEPTED).json(category)
      } catch (error) {
        return response.status(HttpStatus.BAD_REQUEST).json({message:"failed"+error})
      }
  }

  @Get(':id')
  async findOne(@Res() response,@Param('id') id: string) {
    try {
      const category=await this.categoryService.findOne(id)
      return response.status(HttpStatus.ACCEPTED).json(category)
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'+error})
    }
  }

  @Patch(':id')
  async update(@Res() response,@Param('id') id: string, @Body() updateCategoryDto: UpdateCategoryDto) {
    try {
      const category=await this.categoryService.update(id,updateCategoryDto)
      return response.status(HttpStatus.ACCEPTED).json(category)
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'+error})
    }
  }

  @Delete(':id')
  async remove(@Res() response,@Param('id') id: string) {
    try {
      const category=await this.categoryService.remove(id)
      return response.status(HttpStatus.ACCEPTED).json(category)
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'+error})
    }
  }
}
