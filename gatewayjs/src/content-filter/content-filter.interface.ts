import { ICRUDService } from "../business/crudservice/crudservice.interface";
import { ContentFilterRuleDocument } from "../models/contentfilter";
import { ContentFilterRuleDTO } from "../models/contentfilter/dto";

export interface IContentFilterService extends ICRUDService<ContentFilterRuleDocument, ContentFilterRuleDTO> {
  applyFilter({ ruleId }: { ruleId: string }): Promise<any>;
  applyFilters(): Promise<any>;
}
