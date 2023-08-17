import { ConflictException } from "@nestjs/common";
import { Db, ObjectId, WithId } from "mongodb";
import ArticleContentFilterActions from "../../article/ArticleContentFilterActions";
import { Article } from "../../models/Article";
import { ContentFilterRule } from "../../models/ContentFilter";
import FindByIdOperation from "../FindByIdOperation";
import { Operation } from "../Operation";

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
      throw new ConflictException({
        entity: this.entityName,
        errors: validationResults,
      });
    }
    const { ruleId } = data;
    const rule: WithId<ContentFilterRule> =
      await this.findByIdOperation.execute(ruleId);
    const articles = await this.dbConnection
      .collection<Article>("article")
      .find()
      .toArray();
    for (const article of articles) {
      await this.contentFilterActions.filterArticleContent({ rule, article });
    }
  }
}
