import { Express } from "express";
import IValidatorConstraints from "../models/IValidatorConstraints";
import { EntityName, IService, Service } from "./Service";
import { Article, ContentFilterRule } from "@prisma/client";
import ArticleContentFilterActions from "./ArticleContentFilterActions";
import NotFoundError from "../models/errors/NotFoundError";
import ValidationError from "../models/errors/ValidationError";

export interface IContentFilterService extends IService<ContentFilterRule> {
    applyFilter({ type, ruleId }: { type: string, ruleId: string }): Promise<any>;
}

export class ContentFilterService extends Service<ContentFilterRule> implements IContentFilterService {
    constraints: IValidatorConstraints = {
        type: {
            presence: true,
            inclusion: ["exact", "regex"]
        },
        matchAction: {
            presence: true,
            inclusion: ["delete", "reject"]
        },
        value: {
            presence: true
        }
    };
    entityName: EntityName = "contentFilterRule";
    includedChildren: { [key: string]: boolean; } = {
        rejectedContent: true
    };
    articleContentFilterActions = new ArticleContentFilterActions(this.dbConnection);

    async applyFilter({ ruleId }: { ruleId: string; }): Promise<any> {
        const validationResults = this.customValidation({ ruleId }, {
            ruleId: {
                presence: true,
                type: "string"
            }
        });
        if (validationResults) {
            throw new ValidationError("request", "", validationResults);
        }
        const rule: ContentFilterRule = await this.findById(ruleId);
        if (!rule) {
            throw new NotFoundError("Content filter rule", { id: ruleId });
        }
        const articles = await this.dbConnection.article.findMany();
        for (const article of articles) {
            await this.articleContentFilterActions.filterArticleContent({ rule, article });
        }
        
    }
    async applyFilters(): Promise<any> {
        const [deleteRules, rejectRules] = await this.articleContentFilterActions.getRulesGroupedByMatchAction();
        const articles: Article[] = await this.dbConnection.article.findMany();
        const newArticles: Article[] = [];
        for (const rule of deleteRules) {
            for (const article of articles) {
                newArticles.push(await this.articleContentFilterActions.filterArticleContent({ rule, article }));
            }
        }
        for (const rule of rejectRules) {
            for (const article of newArticles) {
                await this.articleContentFilterActions.filterArticleContent({ rule, article });
            }
        }
    }
    mapHTTPRoutes(app: Express): void {
        super.mapHTTPRoutes(app);
        app.post('/apply.filter', (req, res, next) => {
            this.applyFilter(req.body).then(results => res.send(results)).catch(next);
        });
        app.post('/apply.filters', (req, res, next) => {
            this.applyFilters().then(results => res.send(results)).catch(next);
        });
    }
    async create(data: ContentFilterRule): Promise<ContentFilterRule> {
        const rule = await super.create(data);
        const articles = await this.dbConnection.article.findMany();
        for (const article of articles) {
            await this.articleContentFilterActions.filterArticleContent({ rule, article });
        }
        return rule;
    }
}