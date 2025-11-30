import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus, Res } from '@nestjs/common';
import { InterviewEventService } from './interview-event.service';
import { CreateInterviewEventDto } from './dto/create-interview-event.dto';
import { UpdateInterviewEventDto } from './dto/update-interview-event.dto';

@Controller('interview-event')
export class InterviewEventController {
  constructor(private readonly interviewEventService: InterviewEventService) {}

  @Post()
  async create(@Res() response,@Body() createInterviewEventDto: CreateInterviewEventDto) {
    try {
      const exp=await this.interviewEventService.create(createInterviewEventDto)
      return response.status(HttpStatus.ACCEPTED).json({exp})
      
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }
  }

  
  @Get('/by_candidate/:id')
  async getInterviewByCandidateId(@Res() response,@Param('id') id: string) {
    try {
      const interview=await this.interviewEventService.getInterviewByCandidateId(id)
      return response.status(HttpStatus.ACCEPTED).json(interview)
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'+error})
    }
  }


  @Get()
 async findAll(@Res() response) {
    try {
      const exp=await this.interviewEventService.findAll()
      return response.status(HttpStatus.ACCEPTED).json({exp})
      
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }
  }

  @Get(':id')
  async findOne(@Res() response,@Param('id') id: string) {
    try {
      const exp=await this.interviewEventService.findOne(id)
      return response.status(HttpStatus.ACCEPTED).json({exp})
      
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  }

  @Patch(':id')
  async update(@Res() response,@Param('id') id: string, @Body() updateInterviewEventDto: UpdateInterviewEventDto) {
    try {
      const exp=await this.interviewEventService.update(id,updateInterviewEventDto)
      return response.status(HttpStatus.ACCEPTED).json({exp})
      
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  }

  @Delete(':id')
  async remove(@Res() response,@Param('id') id: string) {
    try {
      const exp=await this.interviewEventService.remove(id)
      return response.status(HttpStatus.ACCEPTED).json({exp})
      
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'})
    }  }
}
