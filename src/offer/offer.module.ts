
import { MongooseModule } from '@nestjs/mongoose';
import { Module } from '@nestjs/common';
import { OfferService } from './offer.service';
import { OfferController } from './offer.controller';
import { OfferSchema } from './entities/offer.entity';
import { CategorySchema } from 'src/category/entities/category.entity';
import { UserSchema } from 'src/user/entities/user.entity';

@Module({
  imports:[MongooseModule.forFeature([{name:'offer',schema:OfferSchema},{name:'category',schema:CategorySchema},{name:'user',schema:UserSchema}])],
  controllers: [OfferController],
  providers: [OfferService],
})
export class OfferModule {}
