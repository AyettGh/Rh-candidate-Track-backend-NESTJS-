import { Module } from '@nestjs/common';
import { EducationService } from './education.service';
import { EducationController } from './education.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { EducationSchema } from './entities/education.entity';
import { CandidateSchema } from 'src/candidate/entities/candidate.entity';
import { UserSchema } from 'src/user/entities/user.entity';

@Module({
  imports:[MongooseModule.forFeature([{name:'education',schema:EducationSchema},{name:'user',schema:UserSchema}])],
  controllers: [EducationController],
  providers: [EducationService],
})
export class EducationModule {}
