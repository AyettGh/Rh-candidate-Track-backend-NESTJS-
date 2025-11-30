import { Module } from '@nestjs/common';
import { RecruterService } from './recruter.service';
import { RecruterController } from './recruter.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { RecruterSchema } from './entities/recruter.entity';
import { UserSchema } from 'src/user/entities/user.entity';

@Module({
  imports:[MongooseModule.forFeature([{name:'user',schema:UserSchema}])],
  controllers: [RecruterController],
  providers: [RecruterService],
})
export class RecruterModule {}
