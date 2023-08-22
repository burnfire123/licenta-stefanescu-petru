import { BasicEntity } from "./BasicEntity";
import { Article } from "./Article";

export interface TargetOccurrence {
  target?: Target;
  article?: Article;
  targetId: string;
  articleId: string;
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
  _id?: string;
  otherId: string;
  active: boolean;
  kind: TargetRelationKind;
  data: object;
}
