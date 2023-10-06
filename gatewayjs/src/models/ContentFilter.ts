import { Article } from "./Article";
import { ObjectId } from "mongodb";
import mongoose, { Document } from "mongoose";
import { Schema, Prop, SchemaFactory } from "@nestjs/mongoose";

export enum ContentFilterRuleType {
  exact = "exact",
  regex = "regex",
}

export enum ContentFilterRuleMatchAction {
  delete = "delete",
  reject = "reject",
}

@Schema({
  timestamps: true,
})
export class ContentFilterRule extends Document {
  @Prop()
  name?: string;
  @Prop({
    type: String,
    enum: ["exact", "regex"],
    required: true,
  })
  type: ContentFilterRuleType;
  @Prop({
    required: true,
  })
  value: string;
  @Prop({
    type: String,
    required: true,
    enum: ["delete", "reject"],
  })
  matchAction: ContentFilterRuleMatchAction;
  @Prop({
    type: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "RejectedContent",
      },
    ],
    default: [],
  })
  rejectedContent: RejectedContent[];
}

export const ContentFilterRuleSchema =
  SchemaFactory.createForClass(ContentFilterRule);

@Schema({
  timestamps: true,
})
export class RejectedContent extends Document {
  @Prop({
    required: true,
  })
  content: string;
  @Prop({
    required: true,
    type: mongoose.Schema.Types.ObjectId,
    ref: "Article",
  })
  article: Article;
  @Prop({
    required: true,
    type: mongoose.Schema.Types.ObjectId,
    ref: "ContentFilterRule",
  })
  rejectionRule: ContentFilterRule;
  articleId?: ObjectId;
}

export const RejectedContentSchema =
  SchemaFactory.createForClass(RejectedContent);

// export const RejectedContentSchema = new mongoose.Schema(
//   {
//     content: { type: String, required: true },
//     article: {
//       type: mongoose.SchemaTypes.ObjectId,
//       required: true,
//       ref: "article",
//     },
//     rejectionRule: {
//       type: mongoose.SchemaTypes.ObjectId,
//       required: true,
//       ref: "contentFilterRule",
//     },
//   },
//   {
//     timestamps: true,
//   },
// );

// export const RejectedContentModel = mongoose.model<RejectedContent>(
//   "rejectedContent",
//   RejectedContentSchema,
// );
