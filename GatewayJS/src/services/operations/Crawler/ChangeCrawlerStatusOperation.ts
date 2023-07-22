import { Db, ObjectId } from "mongodb";
import { Crawler } from "../../../models/Crawler";
import FindByIdOperation from "../FindByIdOperation";
import { Operation } from "../Operation";

interface IInput {
    id: ObjectId,
    status: boolean
};

type IOutput = Crawler;

export default class ChangeCrawlerStatusOperation extends Operation<IInput, IOutput> {
    private findByIdOperation: FindByIdOperation<Crawler> = new FindByIdOperation(this.dbConnection, this.entityName);
    constructor(dbConnection: Db) {
        super(dbConnection, "crawler", {
            id: {
                presence: true,
                type: "string"
            },
            status: {
                presence: true,
                type: "boolean"
            }
        });
    }
    async execute(data: IInput): Promise<Crawler> {
        this.validate(data);
        const { id, status } = data;
        const foundCrawler = await this.findByIdOperation.execute(id);
        foundCrawler.active = status;
        const collection = await this.dbConnection.collection<Crawler>("crawler");
        await collection.updateOne({
            _id: id
        }, foundCrawler);
        return collection.findOne({
            _id: id
        });
    }
    
}