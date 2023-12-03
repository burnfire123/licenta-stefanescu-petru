import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document } from "mongoose";
import { User } from "./User";

export interface LearnerConfig {
  name: string;
  value: string;
}

export type LearnerStatus =
  | "offline"
  | "idle"
  | "waiting_train_data"
  | "training"
  | "finding_targets";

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
    default: "offline",
    enum: [
      "offline",
      "idle",
      "waiting_train_data",
      "training",
      "finding_targets",
    ],
  })
  status: LearnerStatus;
  @Prop({
    required: true,
    default: [],
    type: [
      {
        name: { type: String, required: true },
        value: { type: mongoose.Schema.Types.Mixed, required: true },
      },
    ],
  })
  configs: LearnerConfig[];
}

export const LearnerSchema = SchemaFactory.createForClass(Learner);
