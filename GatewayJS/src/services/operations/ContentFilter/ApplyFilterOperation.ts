import { Db, ObjectId, WithId } from "mongodb";
import { ContentFilterRule } from "../../../models/ContentFilter";
import ValidationError from "../../../models/errors/ValidationError";
import ArticleContentFilterActions from "../../ArticleContentFilterActions";
import FindByIdOperation from "../FindByIdOperation";
import { Operation } from "../Operation";
import { Article } from "../../../models/Article";

interface IInput {
  ruleId: ObjectId;
}

export default class ApplyFilterOperation extends Operation<IInput, void> {
  private contentFilterActions: ArticleContentFilterActions;
  private findByIdOperation: FindByIdOperation<WithId<ContentFilterRule>>;
  constructor(dbConnection: Db) {
    super(dbConnection, "contentFilterRule", {
      ruleId: {
        presence: true,
        type: "string",
      },
    });
    this.contentFilterActions = new ArticleContentFilterActions(dbConnection);
    this.findByIdOperation = new FindByIdOperation(
      dbConnection,
      this.entityName,
    );
  }

  async execute(data: IInput): Promise<void> {
    const validationResults = this.validate(data);
    if (validationResults) {
      throw new ValidationError(this.entityName, "", validationResults);
    }
    const { ruleId } = data;
    const rule: WithId<ContentFilterRule> = await this.findByIdOperation.execute(
      ruleId,
    );
    const articles = await this.dbConnection.collection<Article>("article").find().toArray();
    for (const article of articles) {
      await this.contentFilterActions.filterArticleContent({ rule, article });
    }
  }
}
