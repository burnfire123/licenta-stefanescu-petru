import { Express } from "express";
import IValidatorConstraints from "../models/IValidatorConstraints";
import { EntityName, IService, Service } from "./Service";
import { Article, ContentFilterRule } from "@prisma/client";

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
    async filterArticleContent({ rule, article }: { rule: ContentFilterRule, article: Article }): Promise<Article> {
        const { type: ruleType, value, matchAction } = rule;
        const newContent = [], rejectedContent = [];
            for (const paragraph of article.content) {
                if (ruleType === "exact" && paragraph === value || ruleType === "regex" && new RegExp(value).test(paragraph)) {
                    rejectedContent.push(paragraph);
                } else {
                    newContent.push(paragraph);
                }
            }
            const updatedArticle = await this.dbConnection.article.update({
                data: { ...article, content: newContent },
                where: { id: article.id }
            });
            if (matchAction === "reject") {
                await this.dbConnection.rejectedContent.createMany({
                    data: rejectedContent.map(entry => ({
                        articleId: article.id,
                        content: entry,
                        rejectionRuleId: rule.id
                    }))
                });
            }
        return updatedArticle;
    }
    async applyFilter({ ruleId }: { ruleId: string; }): Promise<any> {
        const validationResults = this.customValidation({ ruleId }, {
            ruleId: {
                presence: true,
                type: "string"
            }
        });
        if (validationResults) {
            throw new Error(JSON.stringify(validationResults));
        }
        const rule: ContentFilterRule = await this.findById(ruleId);
        if (!rule) {
            throw new Error(`Content filter rule having id ${ruleId} doesn't exist`);
        }
        const articles = await this.dbConnection.article.findMany();
        for (const article of articles) {
            await this.filterArticleContent({ rule, article });
        }
        
    }
    async applyFilters(): Promise<any> {
        const [deleteRules, rejectRules] = await Promise.all([
            this.dbConnection.contentFilterRule.findMany({
                where: {
                    matchAction: "delete"
                }
            }),
            this.dbConnection.contentFilterRule.findMany({
                where: {
                    matchAction: "reject"
                }
            })
        ]);
        const articles: Article[] = await this.dbConnection.article.findMany();
        const newArticles: Article[] = [];
        for (const rule of deleteRules) {
            for (const article of articles) {
                newArticles.push(await this.filterArticleContent({ rule, article }));
            }
        }
        for (const rule of rejectRules) {
            for (const article of newArticles) {
                await this.filterArticleContent({ rule, article });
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
            await this.filterArticleContent({ rule, article });
        }
        return rule;
    }
}