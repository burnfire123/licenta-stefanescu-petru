import { Inject, Injectable } from "@nestjs/common";
import { Db, ObjectId } from "mongodb";
import { CRUDService } from "src/business/crudservice/crudservice";
import { ContentFilterRule } from "src/models/ContentFilter";
import ApplyFilterOperation from "src/operations/ContentFilter/ApplyFilterOperation";
import ApplyFiltersOperation from "src/operations/ContentFilter/ApplyFiltersOperation";
import CreateContentFilterRuleOperation from "src/operations/ContentFilter/CreateOperation";
import { IContentFilterService } from "./content-filter.interface";

@Injectable()
export class ContentFilterService
  extends CRUDService<ContentFilterRule>
  implements IContentFilterService
{
  constructor(@Inject("dbConnection") dbConnection: Db) {
    super(dbConnection, "contentFilterRule", {
      type: {
        presence: true,
        inclusion: ["exact", "regex"],
      },
      matchAction: {
        presence: true,
        inclusion: ["delete", "reject"],
      },
      value: {
        presence: true,
      },
    });
  }
  private applyFilterOperation: ApplyFilterOperation = new ApplyFilterOperation(
    this.dbConnection,
  );
  private applyFiltersOperation: ApplyFiltersOperation =
    new ApplyFiltersOperation(this.dbConnection);
  createOperation: CreateContentFilterRuleOperation =
    new CreateContentFilterRuleOperation(this.dbConnection);
  async applyFilter(data: { ruleId: ObjectId }): Promise<any> {
    return this.applyFilterOperation.execute(data);
  }
  async applyFilters(): Promise<any> {
    return this.applyFiltersOperation.execute();
  }
}
