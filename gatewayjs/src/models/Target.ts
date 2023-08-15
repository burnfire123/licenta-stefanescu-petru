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
  aliases: string[];
  occurrences: TargetOccurrence[];
  relations: TargetRelation[];
}

export type TargetRelationKind = "parent" | "child"; // "this" target has a "parent/child" relation to "other" target

export interface TargetRelation extends BasicEntity {
  _id?: ObjectId;
  otherId: ObjectId;
  active: boolean;
  kind: TargetRelationKind;
  data: object;
}
