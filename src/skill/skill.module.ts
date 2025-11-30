import { Module } from '@nestjs/common';
import { SkillService } from './skill.service';
import { SkillController } from './skill.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { SkillSchema } from './entities/skill.entity';
import { CandidateSchema } from 'src/candidate/entities/candidate.entity';
import { UserSchema } from 'src/user/entities/user.entity';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'skill', schema: SkillSchema },{name:'user',schema:UserSchema}])
  ],
    controllers: [SkillController],
  providers: [SkillService],
})
export class SkillModule {}
