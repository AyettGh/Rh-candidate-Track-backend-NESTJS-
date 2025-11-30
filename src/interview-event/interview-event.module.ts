import { Module } from '@nestjs/common';
import { InterviewEventService } from './interview-event.service';
import { InterviewEventController } from './interview-event.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { InterviewEventSchema } from './entities/interview-event.entity';
import { UserSchema } from 'src/user/entities/user.entity';
import { CandidatureSchema } from 'src/candidature/entities/candidature.entity';

@Module({
  imports:   [ MongooseModule.forFeature([{name:'interviewEvent',schema:InterviewEventSchema},{name:'user',schema:UserSchema},{name:'candidature',schema:CandidatureSchema}])],

  controllers: [InterviewEventController],
  providers: [InterviewEventService],
})
export class InterviewEventModule {}
