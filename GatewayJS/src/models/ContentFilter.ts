import { BasicEntity } from "./BasicEntity";
import { Article } from "./Article";
import { ObjectId } from "mongodb";

export enum ContentFilterRuleType {
  exact,
  regex,
}

export enum ContentFilterRuleMatchAction {
  delete,
  reject,
}

export interface ContentFilterRule extends BasicEntity {
  name?: string;
  type: ContentFilterRuleType;
  value: string;
  matchAction: ContentFilterRuleMatchAction;
  rejectedContent: RejectedContent[];
}

export interface RejectedContent extends BasicEntity {
  content: string;
  article: Article;
  rejectionRule: ContentFilterRule;
  articleId?: ObjectId;
}
