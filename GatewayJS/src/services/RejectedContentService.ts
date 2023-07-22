import { ICRUDService, CRUDService } from "./CRUDService";
import { Express } from "express";
import RevertRejectedContentOperation from "./operations/RejectedContent/RevertRejectedContent";
import { RejectedContent } from "../models/ContentFilter";
import { Db, ObjectId } from "mongodb";

export interface IRejectedContentService extends ICRUDService<RejectedContent> {
    revertRejectedContent(id: ObjectId): Promise<RejectedContent>;
}


export class RejectedContentService extends CRUDService<RejectedContent> implements IRejectedContentService {
    async revertRejectedContent(id: ObjectId): Promise<RejectedContent> {
        return this.revertRejectedContentOperation.execute(id);
    }
    private revertRejectedContentOperation: RevertRejectedContentOperation = new RevertRejectedContentOperation(this.dbConnection);
    constructor(dbConnection: Db) {
        super(dbConnection, "rejectedContent", {}, {
            article: true,
            rejectionRule: true
        });
    }
    mapHTTPRoutes(app: Express): void {
        super.mapHTTPRoutes(app);
        app.post(`/${this.entityName}/:id/revert`, (req, res, next) => {
            this.revertRejectedContent(new ObjectId(req.params.id)).then(results => res.send(results)).catch(next);
        });
    }
}