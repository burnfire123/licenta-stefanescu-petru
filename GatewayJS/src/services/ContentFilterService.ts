import { Express } from "express";
import { CRUDService, ICRUDService } from "./CRUDService";
import ApplyFilterOperation from "./operations/ContentFilter/ApplyFilterOperation";
import ApplyFiltersOperation from "./operations/ContentFilter/ApplyFiltersOperation";
import CreateContentFilterRuleOperation from "./operations/ContentFilter/CreateOperation";
import { ContentFilterRule } from "../models/ContentFilter";
import { Db, ObjectId } from "mongodb";

export interface IContentFilterService extends ICRUDService<ContentFilterRule> {
  applyFilter({ type, ruleId }: { type: string; ruleId: ObjectId }): Promise<any>;
  applyFilters(): Promise<any>;
}

export class ContentFilterService extends CRUDService<ContentFilterRule>
  implements IContentFilterService {
  constructor(dbConnection: Db) {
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
    }, {
      rejectedContent: true,
    });
  }
  private applyFilterOperation: ApplyFilterOperation = new ApplyFilterOperation(
    this.dbConnection,
  );
  private applyFiltersOperation: ApplyFiltersOperation =
    new ApplyFiltersOperation(this.dbConnection);
  createOperation: CreateContentFilterRuleOperation = new CreateContentFilterRuleOperation(this.dbConnection);
  async applyFilter(data: { ruleId: ObjectId }): Promise<any> {
    return this.applyFilterOperation.execute(data);
  }
  async applyFilters(): Promise<any> {
    return this.applyFiltersOperation.execute();
  }
  mapHTTPRoutes(app: Express): void {
    super.mapHTTPRoutes(app);
    app.post("/apply.filter", (req, res, next) => {
      this.applyFilter(req.body).then((results) => res.send(results)).catch(
        next,
      );
    });
    app.post("/apply.filters", (req, res, next) => {
      this.applyFilters().then((results) => res.send(results)).catch(next);
    });
  }
  async create(data: ContentFilterRule): Promise<ContentFilterRule> {
    return this.createOperation.execute(data);
  }
}
