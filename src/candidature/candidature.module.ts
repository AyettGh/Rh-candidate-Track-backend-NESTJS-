import { Module } from '@nestjs/common';
import { CandidatureService } from './candidature.service';
import { CandidatureController } from './candidature.controller';
import { CandidatureSchema } from './entities/candidature.entity';
import { MongooseModule } from '@nestjs/mongoose';
import { OfferSchema } from 'src/offer/entities/offer.entity';
import { UserSchema } from 'src/user/entities/user.entity';
import { InterviewEventSchema } from 'src/interview-event/entities/interview-event.entity';

@Module({
  imports:[
    
    MongooseModule.forFeature([{name:'candidature',schema:CandidatureSchema},{name:'offer',schema:OfferSchema},{name:'user',schema:UserSchema},{name:'interview-event',schema:InterviewEventSchema}])],
  controllers: [CandidatureController],
  providers: [CandidatureService],
})
export class CandidatureModule {}
