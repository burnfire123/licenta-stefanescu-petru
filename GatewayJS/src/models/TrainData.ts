import { BasicEntity } from "./BasicEntity";
import { Article } from "./Article";
import { ObjectId } from "mongodb";

export interface TrainDataLabel extends BasicEntity {
  name: string;
  value: number;
}

export interface TrainData extends BasicEntity {
  sourceArticle?: Article;
  articleId?: ObjectId;
  paragraph: string;
  labels: TrainDataLabel[];
}
