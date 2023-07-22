import { BasicEntity } from "./BasicEntity";
import { Article } from "./Article";
import { ObjectId } from "mongodb";

export interface TrainDataLabel extends BasicEntity {
  name: string;
  value: number;
  trainData: TrainData;
}

export interface TrainData extends BasicEntity {
  sourceArticle: Article;
  articleId?: ObjectId;
  sentence: string;
  labels: TrainDataLabel[];
}
