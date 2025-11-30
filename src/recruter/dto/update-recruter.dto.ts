import { PartialType } from '@nestjs/mapped-types';
import { CreateRecruterDto } from './create-recruter.dto';

export class UpdateRecruterDto extends PartialType(CreateRecruterDto) {}
