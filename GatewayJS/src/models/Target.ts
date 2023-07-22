import { BasicEntity } from "./BasicEntity";
import { Article } from "./Article";

export interface TargetOccurrence {
  target: Target;
  article: Article;
}

export interface Target extends BasicEntity {
  name: string;
  type: string;
  occurrences: TargetOccurrence[];
}
