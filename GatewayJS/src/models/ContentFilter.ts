import { BasicEntity } from "./BasicEntity";
import { Article } from "./Article";
import { ObjectId } from "mongodb";

export enum ContentFilterRuleType {
  exact = "exact",
  regex = "regex",
}

export enum ContentFilterRuleMatchAction {
  delete = "delete",
  reject = "reject",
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
