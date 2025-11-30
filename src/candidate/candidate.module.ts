import { Module } from '@nestjs/common';
import { CandidateService } from './candidate.service';
import { CandidateController } from './candidate.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { CandidateSchema } from './entities/candidate.entity';
import { UserSchema } from 'src/user/entities/user.entity';

@Module({
  imports:[MongooseModule.forFeature([{name:'user',schema:UserSchema}, ])],
  controllers: [CandidateController],
  providers: [CandidateService],
})
export class CandidateModule {}
