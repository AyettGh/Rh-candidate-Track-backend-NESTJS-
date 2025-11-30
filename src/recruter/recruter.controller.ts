import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpStatus, UseInterceptors, UploadedFile } from '@nestjs/common';
import { RecruterService } from './recruter.service';
import { CreateRecruterDto } from './dto/create-recruter.dto';
import { UpdateRecruterDto } from './dto/update-recruter.dto';
import { response } from 'express';
import { extname } from 'path';
import { FileInterceptor } from '@nestjs/platform-express';
import {diskStorage} from "multer"
@Controller('recruter')
export class RecruterController {
  constructor(private readonly recruterService: RecruterService) {}

  @Post()

  @UseInterceptors(FileInterceptor("file",{
    storage:diskStorage({
      destination:'./uploads/recruter',
      filename:(req,file,cb)=>{
        cb(null,`${new Date().getTime()}${extname(file.originalname)}`)}
    })
}))
  async create(@Res() response,@Body() createRecruterDto: CreateRecruterDto ,@UploadedFile()file) {
    try {
      createRecruterDto.file =file ? file.filename:null
      const rec=await this.recruterService.create(createRecruterDto)
      return response.status(HttpStatus.ACCEPTED).json({rec})
      
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:error})
    }
  }

  @Get()
  async findAll(@Res() response) {
    try {
      const rec=await this.recruterService.findAll()
      return response.status(HttpStatus.ACCEPTED).json({rec})
      
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  }

  @Get(':id')
  async findOne(@Res() response,@Param('id') id: string) {
    try {
      const rec=await this.recruterService.findOne(id)
      return response.status(HttpStatus.ACCEPTED).json({rec})
      
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  }

    @Patch(':id')
    @UseInterceptors(FileInterceptor("file",{
      storage:diskStorage({
        destination:'./uploads/recruter',
        filename:(req,file,cb)=>{
          cb(null,`${new Date().getTime()}${extname(file.originalname)}`)}
      })
  }))
  async update(@Res() response,@Param('id') id: string, @Body() updateRecruterDto: UpdateRecruterDto,@UploadedFile()file) {
    try {
      const newImg=file?file.filename:null
      if(!newImg)
      {
        updateRecruterDto.file=updateRecruterDto.file}
      else{
        updateRecruterDto.file=newImg
      }
      const rec=await this.recruterService.update(id,updateRecruterDto)
      return response.status(HttpStatus.ACCEPTED).json({rec})
      
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  }

  @Delete(':id')
  async remove(@Res() response,@Param('id') id: string) {
    try {
      const rec=await this.recruterService.remove(id)
      return response.status(HttpStatus.ACCEPTED).json({rec})
      
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  }
}
