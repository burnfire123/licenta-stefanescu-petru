import { ObjectId } from "mongodb";
import { ContentFilterRule } from "src/models/ContentFilter";
import { ICRUDService } from "../business/crudservice/crudservice.interface";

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
