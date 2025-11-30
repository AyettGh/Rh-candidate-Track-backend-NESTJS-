import { PartialType } from '@nestjs/mapped-types';
import { CreateInterviewEventDto } from './create-interview-event.dto';

export class UpdateInterviewEventDto extends PartialType(CreateInterviewEventDto) {}
