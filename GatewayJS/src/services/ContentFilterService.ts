import { Express } from "express";
import IValidatorConstraints from "../models/IValidatorConstraints";
import { EntityName, IService, Service } from "./Service";
import { ContentFilterRule } from "@prisma/client";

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
        const { type: ruleType, value, matchAction } = rule;
        if (!rule) {
            throw new Error(`Content filter rule having id ${ruleId} doesn't exist`);
        }
        const articles = await this.dbConnection.article.findMany();
        for (const article of articles) {
            const newContent = [], rejectedContent = [];
            for (const paragraph of article.content) {
                if (ruleType === "exact" && paragraph === value || ruleType === "regex" && new RegExp(value).test(paragraph)) {
                    rejectedContent.push(paragraph);
                } else {
                    newContent.push(paragraph);
                }
            }
            await this.dbConnection.article.update({
                data: { ...article, content: newContent },
                where: { id: article.id }
            });
            if (matchAction === "reject") {
                await this.dbConnection.rejectedContent.createMany({
                    data: rejectedContent.map(entry => ({
                        articleId: article.id,
                        content: entry,
                        rejectionRuleId: ruleId
                    }))
                });
            }
        }
        
    }
    mapHTTPRoutes(app: Express): void {
        super.mapHTTPRoutes(app);
        app.post('/apply.filter', (req, res, next) => {
            this.applyFilter(req.body).then(results => res.send(results)).catch(next);
        });
    }
    async create(data: any): Promise<any> {
        const results = await super.create(data);
        return results;
    }
}