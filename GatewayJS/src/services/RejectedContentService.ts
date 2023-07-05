import { ICRUDService, CRUDService } from "./CRUDService";
import { PrismaClient, RejectedContent } from "@prisma/client";
import { Express } from "express";
import NotFoundError from "../models/errors/NotFoundError";
import RevertRejectedContentOperation from "./operations/RejectedContent/RevertRejectedContent";

export interface IRejectedContentService extends ICRUDService<RejectedContent> {
    revertRejectedContent(id: string): Promise<RejectedContent>;
}


export class RejectedContentService extends CRUDService<RejectedContent> implements IRejectedContentService {
    async revertRejectedContent(id: string): Promise<RejectedContent> {
        return this.revertRejectedContentOperation.execute(id);
    }
    private revertRejectedContentOperation: RevertRejectedContentOperation = new RevertRejectedContentOperation(this.dbConnection);
    constructor(dbConnection: PrismaClient) {
        super(dbConnection, "rejectedContent", {}, {
            article: true,
            rejectionRule: true
        });
    }
    mapHTTPRoutes(app: Express): void {
        super.mapHTTPRoutes(app);
        app.post(`/${this.entityName}/:id/revert`, (req, res, next) => {
            this.revertRejectedContent(req.params.id).then(results => res.send(results)).catch(next);
        });
    }
}