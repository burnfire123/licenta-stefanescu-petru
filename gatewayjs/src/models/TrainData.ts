import { BasicEntity } from "./BasicEntity";
import { Article } from "./Article";

export interface TrainDataLabel extends BasicEntity {
  name: string;
  value: number;
}

export interface TrainData extends BasicEntity {
  sourceArticle?: Article;
  articleId?: string;
  paragraph: string;
  labels: TrainDataLabel[];
}
