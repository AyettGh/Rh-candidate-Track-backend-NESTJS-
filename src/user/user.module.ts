import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { UserSchema } from './entities/user.entity';
import { CandidateSchema } from 'src/candidate/entities/candidate.entity';
import { RecruterSchema } from 'src/recruter/entities/recruter.entity';

@Module({
  imports:[MongooseModule.forFeature([{name:'user',schema:UserSchema
    ,discriminators:[
      {name:'candidate',schema:CandidateSchema},
      {name:'recruter',schema:RecruterSchema}
    ]
  }])],
  controllers: [UserController],
  providers: [UserService],
  exports:[UserService]//to use it in other module
})
export class UserModule {}
