import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document } from "mongoose";
import { User } from "./User";

export interface LearnerConfig {
  name: string;
  value: string;
}

@Schema({
  timestamps: true,
})
export class Learner extends Document {
  @Prop({
    required: true,
    default: true,
  })
  active: boolean;
  @Prop({
    required: true,
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  })
  user?: User;
  userId: string;
  @Prop({
    required: true,
    default: [],
    type: [
      {
        name: { type: String, required: true },
        value: { type: String, required: true },
      },
    ],
  })
  configs: LearnerConfig[];
}

export const LearnerSchema = SchemaFactory.createForClass(Learner);

// export const LearnerSchema = new mongoose.Schema(
//   {
//     active: { type: Boolean, required: true, default: true },
//     user: { type: mongoose.SchemaTypes.ObjectId, required: true, ref: "user" },
//     configs: {
//       type: [
//         {
//           name: { type: String, required: true },
//           value: { type: String, required: true },
//         },
//       ],
//       required: true,
//     },
//   },
//   {
//     timestamps: true,
//   },
// );

// export const LearnerModel = mongoose.model<Learner>("learner", LearnerSchema);
