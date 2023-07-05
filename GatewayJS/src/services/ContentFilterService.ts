import { Express } from "express";
import IValidatorConstraints from "../models/IValidatorConstraints";
import { CRUDService, ICRUDService } from "./CRUDService";
import { Article, ContentFilterRule, PrismaClient } from "@prisma/client";
import ArticleContentFilterActions from "./ArticleContentFilterActions";
import { EntityName } from "../models/EntityName";
import ApplyFilterOperation from "./operations/ContentFilter/ApplyFilterOperation";
import ApplyFiltersOperation from "./operations/ContentFilter/ApplyFiltersOperation";
import CreateContentFilterRuleOperation from "./operations/ContentFilter/CreateOperation";

export interface IContentFilterService extends ICRUDService<ContentFilterRule> {
  applyFilter({ type, ruleId }: { type: string; ruleId: string }): Promise<any>;
  applyFilters(): Promise<any>;
}

export class ContentFilterService extends CRUDService<ContentFilterRule>
  implements IContentFilterService {
  constructor(dbConnection: PrismaClient) {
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
  async applyFilter(data: { ruleId: string }): Promise<any> {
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
