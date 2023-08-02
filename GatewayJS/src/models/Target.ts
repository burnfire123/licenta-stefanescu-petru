import { BasicEntity } from "./BasicEntity";
import { Article } from "./Article";
import { ObjectId } from "mongodb";

export interface TargetOccurrence {
  target?: Target;
  article?: Article;
  targetId: ObjectId;
  articleId: ObjectId;
}

export interface Target extends BasicEntity {
  name: string;
  type: string;
  data: object;
  aliases?: string[];
  occurrences?: TargetOccurrence[];
  parent?: Target;
  parentId?: ObjectId;
  children?: Target[];
  childrenIds?: ObjectId[];
}
