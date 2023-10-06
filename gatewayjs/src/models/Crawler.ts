import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document } from "mongoose";
import { Publication } from "./Publication";
import { User } from "./User";

export interface CrawlerConfig {
  name: string;
  value: string;
}

@Schema({
  timestamps: true,
})
export class Crawler extends Document {
  @Prop({
    required: true,
  })
  type: string;
  @Prop({
    required: true,
    default: true,
  })
  active: boolean;
  @Prop({
    required: true,
    default: [],
    type: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Publication",
      },
    ],
  })
  publications: Publication[];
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
  configs: CrawlerConfig[];
  @Prop({
    required: true,
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  })
  user?: User;
  userId?: string;
}

export const CrawlerSchema = SchemaFactory.createForClass(Crawler);

// export const CrawlerSchema = new mongoose.Schema(
//   {
//     type: { type: String, required: true },
//     active: { type: Boolean, required: true, default: true },
//     configs: {
//       type: [
//         {
//           name: { type: String, required: true },
//           value: { type: String, required: true },
//         },
//       ],
//       required: true,
//     },
//     user: {
//       type: mongoose.SchemaTypes.ObjectId,
//       ref: "user",
//       required: true,
//     },
//   },
//   {
//     timestamps: true,
//   },
// );

// export const CrawlerModel = mongoose.model<Crawler>("cralwer", CrawlerSchema);
