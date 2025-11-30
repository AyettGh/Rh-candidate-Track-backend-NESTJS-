import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document, Types } from "mongoose";
@Schema({timestamps:true})
    export class EntretienDetails {
        @Prop()
        lieu?: string;
        @Prop()
        meetingLink?: string;
        @Prop()
        notes?: string;
      }
      export const EntretienDetailsSchema = SchemaFactory.createForClass(EntretienDetails);
      @Schema()
      export class InterviewEvent extends Document {

          @Prop()
          dateDebut: Date
          @Prop()
          dateFin: Date
          @Prop()
          type: string
        @Prop({ type: EntretienDetailsSchema })
        details: EntretienDetails;
          @Prop()
          resultat: string
    @Prop({type:mongoose.Schema.Types.ObjectId,ref:'candidature'})
    candidature:Types.ObjectId
}
export const InterviewEventSchema=SchemaFactory.createForClass(InterviewEvent)
