import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpStatus } from '@nestjs/common';
import { ExperienceService } from './experience.service';
import { CreateExperienceDto } from './dto/create-experience.dto';
import { UpdateExperienceDto } from './dto/update-experience.dto';
import { response } from 'express';

@Controller('experience')
export class ExperienceController {
  constructor(private readonly experienceService: ExperienceService) {}

  @Post()
  async create(@Res() response,@Body() createExperienceDto: CreateExperienceDto) {
    try {
      const exp=await this.experienceService.create(createExperienceDto)
      return response.status(HttpStatus.ACCEPTED).json({exp})
      
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }
  }

  @Get()
 async findAll(@Res() response) {
    try {
      const exp=await this.experienceService.findAll()
      return response.status(HttpStatus.ACCEPTED).json({exp})
      
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }
  }

  @Get(':id')
  async findOne(@Res() response,@Param('id') id: string) {
    try {
      const exp=await this.experienceService.findOne(id)
      return response.status(HttpStatus.ACCEPTED).json({exp})
      
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  }

  @Patch(':id')
  async update(@Res() response,@Param('id') id: string, @Body() updateExperienceDto: UpdateExperienceDto) {
    try {
      const exp=await this.experienceService.update(id,updateExperienceDto)
      return response.status(HttpStatus.ACCEPTED).json({exp})
      
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  }

  @Delete(':id')
  async remove(@Res() response,@Param('id') id: string) {
    try {
      const exp=await this.experienceService.remove(id)
      return response.status(HttpStatus.ACCEPTED).json({exp})
      
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  }
}
