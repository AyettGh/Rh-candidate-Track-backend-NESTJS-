import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpStatus } from '@nestjs/common';
import { CertificationService } from './certification.service';
import { CreateCertificationDto } from './dto/create-certification.dto';
import { UpdateCertificationDto } from './dto/update-certification.dto';
import { response } from 'express';

@Controller('certification')
export class CertificationController {
  constructor(private readonly certificationService: CertificationService) {}

  @Post()
  async create(@Res() response,@Body() createCertificationDto: CreateCertificationDto) {
    try {
      const certification=await this.certificationService.create(createCertificationDto)
      return response.status(HttpStatus.CREATED).json({message:'certif is ',certification})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'+error})
    }
  }

  @Get()
  async findAll(@Res() response) {
    try {
      const certification=await this.certificationService.findAll()
      return response.status(HttpStatus.ACCEPTED).json({message:'certif is ',certification})
      
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'+error})
    }  }

  @Get(':id')
  async findOne(@Res() response,@Param('id') id: string) {
    try {
      const certification=await this.certificationService.findOne(id)
      return response.status(HttpStatus.ACCEPTED).json({message:'certif is ',certification})
      
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'+error})
    }
  }

  @Patch(':id')
  async update(@Res() response,@Param('id') id: string, @Body() updateCertificationDto: UpdateCertificationDto) {
    try {
      const certification=this.certificationService.update(id,updateCertificationDto)
      return response.status(HttpStatus.ACCEPTED).json({message:'certif is ',certification})

      
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'+error})
    }
  }

  @Delete(':id')
  remove(@Res() response,@Param('id') id: string) {
    try {
      const certification=this.certificationService.remove(id)
      return response.status(HttpStatus.ACCEPTED).json({message:'certif is ',certification})

      
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'+error})
    }
  }
}
