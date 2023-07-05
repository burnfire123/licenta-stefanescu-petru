import { Crawler, PrismaClient } from "@prisma/client";
import FindByIdOperation from "../FindByIdOperation";
import { Operation } from "../Operation";

interface IInput {
    id: string,
    status: boolean
};

type IOutput = Crawler;

export default class ChangeCrawlerStatusOperation extends Operation<IInput, IOutput> {
    private findByIdOperation: FindByIdOperation<Crawler> = new FindByIdOperation(this.dbConnection, this.entityName);
    constructor(dbConnection: PrismaClient) {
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
        return this.dbConnection.crawler.update({
            where: { id },
            data: foundCrawler
        });
    }
    
}