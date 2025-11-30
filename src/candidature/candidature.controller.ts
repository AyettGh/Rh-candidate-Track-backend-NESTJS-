import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus, Res, UseInterceptors, UploadedFile } from '@nestjs/common';
import { CandidatureService } from './candidature.service';
import { CreateCandidatureDto } from './dto/create-candidature.dto';
import { UpdateCandidatureDto } from './dto/update-candidature.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { extname } from 'path';
import {diskStorage} from "multer"

@Controller('candidature')
export class CandidatureController {
  constructor(private readonly candidatureService: CandidatureService) {}

  
  @Post()

  @UseInterceptors(FileInterceptor("cv",{
    storage:diskStorage({
      destination:'./uploads/candidature',
      filename:(req,file,cb)=>{
        cb(null,`${new Date().getTime()}${extname(file.originalname)}`)}
    })
}))

  async create(@Res() response,@Body() createCandidatureDto: CreateCandidatureDto,@UploadedFile()file) {

    try {
     createCandidatureDto.cv=file ? file.filename:null
      const candidature=await this.candidatureService.createCandidature(createCandidatureDto)
      return response.status(HttpStatus.ACCEPTED).json(candidature)
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'failed '+error})
    }

  }

  @Get()
  async findAll(@Res() response) {
      try {
        const candidature=await this.candidatureService.findAll()
        return response.status(HttpStatus.ACCEPTED).json(candidature)
      } catch (error) {
        return response.status(HttpStatus.BAD_REQUEST).json({message:"failed"+error})
      }
  }

  @Get(':id')
  async findOne(@Res() response,@Param('id') id: string) {
    try {
      const candidature=await this.candidatureService.findOne(id)
      return response.status(HttpStatus.ACCEPTED).json(candidature)
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'+error})
    }
  }

  @Get('/by_candidate/:id')
  async getCandidatureByCandidateId(@Res() response,@Param('id') id: string) {
    try {
      const candidature=await this.candidatureService.getCandidatureByCandidateId(id)
      return response.status(HttpStatus.ACCEPTED).json(candidature)
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'+error})
    }
  }
  @Patch(':id')
  @UseInterceptors(FileInterceptor("cv",{
    storage:diskStorage({
      destination:'./uploads/candidature',
      filename:(req,file,cb)=>{
        cb(null,`${new Date().getTime()}${extname(file.originalname)}`)}
    })
}))
  async update(@Res() response,@Param('id') id: string, @Body() updateCandidatureDto: UpdateCandidatureDto,@UploadedFile() file) {
    try {
      const newimg=file?file.filename:null
      if(!newimg)
      {
        updateCandidatureDto.cv=updateCandidatureDto.cv
      }
      else{
      updateCandidatureDto.cv=newimg
      }
      const candidature=await this.candidatureService.update(id,updateCandidatureDto)
      return response.status(HttpStatus.ACCEPTED).json(candidature)
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'+error})
    }
  }

  @Delete(':id')
  async remove(@Res() response,@Param('id') id: string) {
    try {
      const candidature=await this.candidatureService.remove(id)
      return response.status(HttpStatus.ACCEPTED).json(candidature)
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'+error})
    }
  }
}
