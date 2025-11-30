import { IsDate, IsNotEmpty, IsString } from "class-validator";
import { Document, Types } from "mongoose";
export class EntretienDetailsDto {
    @IsString()
    @IsNotEmpty()
    lieu?: string;
    @IsString()
    @IsNotEmpty()
    meetingLink?: string;
    @IsString()
    @IsNotEmpty()
    notes?: string;
  }


     
export class CreateInterviewEventDto extends Document{
    @IsDate()
    @IsNotEmpty()
    dateDebut: Date
    @IsDate()
    @IsNotEmpty()
    dateFin: Date
    @IsString()
    @IsNotEmpty()
    resultat: string
    @IsString()
    @IsNotEmpty()
    type: string
   
  details: EntretienDetailsDto;

  candidature:Types.ObjectId
}
