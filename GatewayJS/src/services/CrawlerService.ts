import { IService, EntityName, Service } from "./Service";
import IValidatorConstraints from "../models/IValidatorConstraints";
import { Crawler, UserStatus } from "@prisma/client";
import NotFoundError from "../models/errors/NotFoundError";
import { Express } from "express";
import ConflictError from "../models/errors/ConflictError";

export interface ICrawlerService extends IService<Crawler> {
    activateCrawler(id: string): Promise<Crawler>;
    deactivateCrawler(id: string): Promise<Crawler>;
}


export class CrawlerService extends Service<Crawler> implements ICrawlerService {
    private async changeCrawlerStatus(id: string, status: boolean): Promise<Crawler> {
        const foundCrawler = await this.dbConnection.crawler.findUnique({
            where: { id }
        });
        if (!foundCrawler) {
            throw new NotFoundError(this.entityName, { id });
        }
        foundCrawler.active = status;
        return this.dbConnection.crawler.update({
            where: { id },
            data: foundCrawler
        });
    }
    async activateCrawler(id: string): Promise<Crawler> {
        return this.changeCrawlerStatus(id, true);
    }
    deactivateCrawler(id: string): Promise<Crawler> {
        return this.changeCrawlerStatus(id, false);
    }
    entityName: EntityName = "crawler";
    constraints: IValidatorConstraints = {
        type: {
            type: "string",
            inclusion: ["programatic","robots_file","visual","manual"]
        },
        userId: {
            presence: true,
            type: "string"
        }
    };
    includedChildren: { [key: string]: boolean; } = {
        publications: true,
        configs: true
    };

    async create(data: any): Promise<Crawler & { token: string }> {
        const { token, user } = await this.dbConnection.userPassword.findFirst({
            where: {
                AND: [
                    {
                        active: true
                    },
                    {
                        userId: data.currentUser.id
                    }
                ]
            },
            select: {
                token: true,
                user: true
            }
        });
        if (user?.status !== UserStatus.active) {
            throw new ConflictError("User is disabled.", { userId: data.currentUser.id });
        }
        const results = await super.create({ ...data, userId: data.currentUser.id, currentUser: undefined });
        return {
            ...results,
            token
        };
    }

    update(id: string, data: any): Promise<Crawler> {
        return super.update(id, { ...data, userId: data.currentUser.id, currentUser: undefined });
    } 

    mapHTTPRoutes(app: Express): void {
        super.mapHTTPRoutes(app);
        app.patch(`/${this.entityName}/:id/activate`, async (req, res, next) => {
            try {
                const results = await this.activateCrawler(req.params.id);
                res.send(results);
            } catch (err) {
                next(err);
            }
        });
        app.patch(`/${this.entityName}/:id/deactivate`, async (req, res, next) => {
            try {
                const results = await this.deactivateCrawler(req.params.id);
                res.send(results);
            } catch (err) {
                next(err);
            }
        });
    }
}