import { Module } from '@nestjs/common';
import { CertificationService } from './certification.service';
import { CertificationController } from './certification.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { CertificationSchema } from './entities/certification.entity';
import { CandidateSchema } from 'src/candidate/entities/candidate.entity';
import { UserSchema } from 'src/user/entities/user.entity';

@Module({
  imports:[MongooseModule.forFeature([{name:'certification',schema:CertificationSchema},{name:'user',schema:UserSchema}])],
  controllers: [CertificationController],
  providers: [CertificationService],
})
export class CertificationModule {}
