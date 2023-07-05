import { PrismaClient, RejectedContent } from "@prisma/client";
import DeleteOperation from "../DeleteOperation";
import FindByIdOperation from "../FindByIdOperation";
import { Operation } from "../Operation"

export default class RevertRejectedContentOperation extends Operation<string, RejectedContent> {
    constructor(dbConnection: PrismaClient) {
        super(dbConnection, "rejectedContent");
    }
    private findByIdOperation: FindByIdOperation<RejectedContent> = new FindByIdOperation(this.dbConnection, this.entityName);
    private deleteOperation: DeleteOperation<RejectedContent> = new DeleteOperation(this.dbConnection, this.entityName);
    async execute(id: string): Promise<RejectedContent> {
        const content = await this.findByIdOperation.execute(id);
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
        return this.deleteOperation.execute(id);
    }

}