/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { UserModule } from './user/user.module';
import { OfferModule } from './offer/offer.module';
import { CategoryModule } from './category/category.module';
import { EducationModule } from './education/education.module';
import { CertificationModule } from './certification/certification.module';
import { SkillModule } from './skill/skill.module';
import { ExperienceModule } from './experience/experience.module';
import { RecruterModule } from './recruter/recruter.module';
import { CandidateModule } from './candidate/candidate.module';
import { CandidatureModule } from './candidature/candidature.module';
import { MulterModule } from '@nestjs/platform-express';
import { InterviewEventModule } from './interview-event/interview-event.module';
import { MailerModule } from '@nestjs-modules/mailer';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
@Module({
  imports: [

      MailerModule.forRoot({

      transport:{
        host:'sandbox.smtp.mailtrap.io',
        port:Number('2525'),
        secure:false,
        auth:{
          user:'8a982777400e77',
          pass:'cf1cccfbb30d7d',
        },

      },
      defaults:{
        from:'"ayett ghribi" <adelejennifer5@gmail.com>'
      },
    }),

    
    MulterModule.register({dest:"./uploads"}),

    MongooseModule.forRoot("mongodb://localhost:27017",{dbName:"rhproject"}), UserModule, OfferModule, CategoryModule, EducationModule, CertificationModule, SkillModule, ExperienceModule, RecruterModule, CandidateModule, CandidatureModule, InterviewEventModule, AuthModule,ConfigModule.forRoot({isGlobal:true})],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
