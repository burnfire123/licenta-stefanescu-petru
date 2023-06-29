import { IService, EntityName, Service } from "./Service";
import IValidatorConstraints from "../models/IValidatorConstraints";
import { RejectedContent } from "@prisma/client";
import { Express } from "express";
import NotFoundError from "../models/errors/NotFoundError";

export interface IRejectedContentService extends IService<RejectedContent> {
    revertRejectedContent(id: string): Promise<RejectedContent>;
}


export class RejectedContentService extends Service<RejectedContent> implements IRejectedContentService {
    async revertRejectedContent(id: string): Promise<RejectedContent> {
        const content = await this.findById(id);
        if (!content) {
            throw new NotFoundError('Rejected content', { id });
        }
        const article = await this.dbConnection.article.findUnique({
            where: {
                id: content.articleId
            }
        });
        article.content.push(content.content);
        await this.dbConnection.article.update({
            where: {
                id: article.id
            },
            data: article
        });
        return this.delete(id);
    }
    entityName: EntityName = "rejectedContent";
    constraints: IValidatorConstraints = {
    };
    includedChildren: { [key: string]: boolean; } = {
        article: true,
        rejectionRule: true
    };
    mapHTTPRoutes(app: Express): void {
        super.mapHTTPRoutes(app);
        app.post(`/${this.entityName}/:id/revert`, (req, res, next) => {
            this.revertRejectedContent(req.params.id).then(results => res.send(results)).catch(next);
        });
    }
}