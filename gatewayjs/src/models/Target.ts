import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document } from "mongoose";
import { Article } from "./Article";

@Schema({
  timestamps: true,
})
export class Target extends Document {
  @Prop({
    required: true,
  })
  name: string;
  @Prop({
    required: true,
  })
  type: string;
  @Prop({
    type: "object",
  })
  data: object;
  @Prop({
    default: [],
  })
  aliases: string[];
  occurrences: TargetOccurrence[];
  @Prop({
    required: true,
    default: [],
    type: [
      {
        otherId: {
          type: mongoose.Schema.Types.ObjectId,
          required: true,
          ref: Target.name,
        },
        active: {
          required: true,
          type: mongoose.Schema.Types.Boolean,
          default: true,
        },
        kind: {
          required: true,
          type: mongoose.Schema.Types.String,
          enum: ["parent", "child"],
        },
        data: { type: "object" },
      },
    ],
  })
  relations: TargetRelation[];
}

export const TargetSchema = SchemaFactory.createForClass(Target);

@Schema({
  timestamps: true,
})
export class TargetOccurrence extends Document {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "Target",
  })
  target: Target;
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "Article",
  })
  article: Article;
  targetId?: string;
  articleId?: string;
}

export const TargetOccurrenceSchema =
  SchemaFactory.createForClass(TargetOccurrence);

export type TargetRelationKind = "parent" | "child"; // "this" target has a "parent/child" relation to "other" target

export interface TargetRelation {
  otherId: string;
  active: boolean;
  kind: TargetRelationKind;
  data: object;
}
