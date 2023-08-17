import { ObjectId } from "mongodb";
import { ICRUDService } from "../business/crudservice/crudservice.interface";
import { ContentFilterRule } from "../models/ContentFilter";

export interface IContentFilterService extends ICRUDService<ContentFilterRule> {
  applyFilter({
    type,
    ruleId,
  }: {
    type: string;
    ruleId: ObjectId;
  }): Promise<any>;
  applyFilters(): Promise<any>;
}
