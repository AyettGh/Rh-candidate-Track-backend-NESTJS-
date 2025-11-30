import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpStatus } from '@nestjs/common';
import { SkillService } from './skill.service';
import { CreateSkillDto } from './dto/create-skill.dto';
import { UpdateSkillDto } from './dto/update-skill.dto';
import { response } from 'express';

@Controller('skill')
export class SkillController {
  constructor(private readonly skillService: SkillService) {}

  @Post()
  async create(@Res() response,@Body() createSkillDto: CreateSkillDto) {
    try {
      const newSkill=await this.skillService.create(createSkillDto)
      return response.status(HttpStatus.CREATED).json({
        message:'offre created with success',newSkill})
      }
       catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json(
        {
          message:'failed to create offer'+error
          }
      )
      
    }
  }

  @Get()
  async findAll(@Res() response) {
    try{
      const allSkill=await this.skillService.findAll()
      return response.status(HttpStatus.ACCEPTED).json({message:'all skills are showing',allSkill})
    }
    catch(error)
    {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'failed to get all offer'+error})
    }
  }

  @Get(':id')
  async findOne(@Res() response,@Param('id') id: string) {
    try {
      const skill=await this.skillService.findOne(id)
      return response.status(HttpStatus.ACCEPTED).json({message:'this is the skill',skill})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'failed to get the skill'+error})
    }
  }

  @Patch(':id')
  async update(@Res() response,@Param('id') id: string, @Body() updateSkillDto: UpdateSkillDto) {
    try {
      const skill=await this.skillService.update(id,updateSkillDto)
      return response.status(HttpStatus.ACCEPTED).json({message:'this is the skill',skill})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'failed to get the skill'+error})
    }
  }

  @Delete(':id')
  async remove(@Res() response,@Param('id') id: string) {
    try {
      const skill=await this.skillService.remove(id)
      return response.status(HttpStatus.ACCEPTED).json({message:'this is the skill',skill})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'failed to get the skill'+error})
    }
  }
}
