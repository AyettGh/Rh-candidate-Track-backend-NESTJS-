import { Module } from '@nestjs/common';
import { ExperienceService } from './experience.service';
import { ExperienceController } from './experience.controller';
import { ExperienceSchema } from './entities/experience.entity';
import { MongooseModule } from '@nestjs/mongoose';
import { CandidateSchema } from 'src/candidate/entities/candidate.entity';
import { UserSchema } from 'src/user/entities/user.entity';

@Module({
  imports:[MongooseModule.forFeature([{name:'experience',schema:ExperienceSchema},{name:'user',schema:UserSchema}])],
  controllers: [ExperienceController],
  providers: [ExperienceService],
})
export class ExperienceModule {}
