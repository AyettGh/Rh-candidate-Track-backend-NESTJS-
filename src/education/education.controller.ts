import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpStatus } from '@nestjs/common';
import { EducationService } from './education.service';
import { CreateEducationDto } from './dto/create-education.dto';
import { UpdateEducationDto } from './dto/update-education.dto';
import { response } from 'express';

@Controller('education')
export class EducationController {
  constructor(private readonly educationService: EducationService) {}

  @Post()
  async create(@Res() response,@Body() createEducationDto: CreateEducationDto) {
    try {
      const education= await this.educationService.create(createEducationDto)
      return response.status(HttpStatus.CREATED).json({education})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'failed '+error})
    }

  }
  @Get()
  async findAll(@Res() response) {
    try {
      const education=await this.educationService.findAll();
      return response.status(HttpStatus.ACCEPTED).json(education)

    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'+error})
    }
  }  

  @Get(':id')
  async findOne(@Res() response,@Param('id') id: string) {
    try {
      const education= this.educationService.findOne(id);
      return response.status(HttpStatus.ACCEPTED).json({message:'this is :',education})

    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'+error})
    }  }

  @Patch(':id')
  async update(@Res() response,@Param('id') id: string, @Body() updateEducationDto: UpdateEducationDto) {
    try {
      const education= this.educationService.update(id,updateEducationDto);
      return response.status(HttpStatus.ACCEPTED).json(education)

    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'+error})
    }  }

  @Delete(':id')
 async remove(@Res() response,@Param('id') id: string) {
    try {
      const education= this.educationService.remove(id);
      return response.status(HttpStatus.ACCEPTED).json(education)

    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'+error})
    }  }
}
