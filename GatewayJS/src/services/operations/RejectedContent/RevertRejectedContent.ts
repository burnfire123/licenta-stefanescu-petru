import { Db, ObjectId } from "mongodb";
import DeleteOperation from "../DeleteOperation";
import FindByIdOperation from "../FindByIdOperation";
import { Operation } from "../Operation"
import { RejectedContent } from "../../../models/ContentFilter";
import { Article } from "../../../models/Article";

export default class RevertRejectedContentOperation extends Operation<ObjectId, RejectedContent> {
    constructor(dbConnection: Db) {
        super(dbConnection, "rejectedContent");
    }
    private findByIdOperation: FindByIdOperation<RejectedContent> = new FindByIdOperation(this.dbConnection, this.entityName);
    private deleteOperation: DeleteOperation<RejectedContent> = new DeleteOperation(this.dbConnection, this.entityName);
    async execute(id: ObjectId): Promise<RejectedContent> {
        const content = await this.findByIdOperation.execute(id);
        const articleCollection = this.dbConnection.collection<Article>("article");
        const article = await articleCollection.findOne({
                _id: content.articleId
        });
        article.content.push(content.content);
        await articleCollection.updateOne({ _id: article._id }, article);
        return this.deleteOperation.execute(id);
    }

}