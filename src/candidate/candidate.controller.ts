import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpStatus, UseInterceptors, UploadedFile } from '@nestjs/common';
import { CandidateService } from './candidate.service';
import { CreateCandidateDto } from './dto/create-candidate.dto';
import { UpdateCandidateDto } from './dto/update-candidate.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { extname } from 'path';
import {diskStorage} from "multer";

@Controller('candidate')
export class CandidateController {
  constructor(private readonly candidateService: CandidateService) {}

  @Post()

    @UseInterceptors(FileInterceptor("file",{
          storage:diskStorage({
            destination:'./uploads/candidate',
            filename:(req,file,cb)=>{
              cb(null,`${new Date().getTime()}${extname(file.originalname)}`)}
          })
    }))

  async create(@Res() response,@Body() createCandidateDto: CreateCandidateDto,@UploadedFile()file) {

     try {
      createCandidateDto.image=file ? file.filename:null
      const can = await this.candidateService.create(createCandidateDto) 
      return response.status(HttpStatus.ACCEPTED).json({can})
     } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'+error})

     }
  }

  @Get()
   async findAll(@Res() response) {
    try {
      const can = await this.candidateService.findAll() 
      return response.status(HttpStatus.ACCEPTED).json({can})
     } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})

     }  }

  @Get(':id')
  async findOne(@Res() response,@Param('id') id: string) {
    try {
      const can = await this.candidateService.findOne(id) 
      return response.status(HttpStatus.ACCEPTED).json({can})
     } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})

     }  }

  @Patch(':id')
  @UseInterceptors(FileInterceptor("file",{
    storage:diskStorage({
      destination:'./uploads/candidate',
      filename:(req,file,cb)=>{
        cb(null,`${new Date().getTime()}${extname(file.originalname)}`)}
    })
}))
  async update(@Res() response,@Param('id') id: string, @Body() updateCandidateDto: UpdateCandidateDto,@UploadedFile() file) {
    try {
      const newImg=file?file.filename:null
      if(!newImg)
      {
      updateCandidateDto.image=updateCandidateDto.image}
      else{
        updateCandidateDto.image=newImg
      }
      const can = await this.candidateService.update(id,updateCandidateDto) 
      return response.status(HttpStatus.ACCEPTED).json({can})
     } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})

     }  }

  @Delete(':id')
  async remove(@Res() response,@Param('id') id: string) {
    try {
      const can = await this.candidateService.remove(id) 
      return response.status(HttpStatus.ACCEPTED).json({can})
     } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})

     }  }
}
