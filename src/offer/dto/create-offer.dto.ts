
import { IsNotEmpty, IsNumber, IsString, MaxLength ,IsDate} from "class-validator"
import { Types } from "mongoose"


export class CreateOfferDto {
    @IsString()
    @MaxLength(30)
    @IsNotEmpty()
    title:string
    @IsString()
    @IsNotEmpty()
     description:string
     @IsString()
     @IsNotEmpty()
     exigence:string
     @IsNumber()
     @IsNotEmpty()
     salary:number
     @IsString()
     @IsNotEmpty()
     localisation:string
     @IsDate()
     @IsNotEmpty()
     dateFin:Date
     @IsString()
     @IsNotEmpty()
     status:string
     category:Types.ObjectId
     candidature:Types.ObjectId[]
     candidate:Types.ObjectId[]
     recruter:Types.ObjectId



}
