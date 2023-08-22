import { ConflictException } from "@nestjs/common";
import { Db } from "mongodb";
import { WithId } from "src/src/models/WithId";
import ArticleContentFilterActions from "../../article/ArticleContentFilterActions";
import { Article } from "../../models/Article";
import { ContentFilterRule } from "../../models/ContentFilter";
import FindByIdOperation from "../FindByIdOperation";
import GetAllOperation from "../GetAllOperation";
import { Operation } from "../Operation";

interface IInput {
  ruleId: string;
}

export default class ApplyFilterOperation extends Operation<IInput, void> {
  private contentFilterActions: ArticleContentFilterActions;
  private findContentFilterByIdOperation: FindByIdOperation<
    WithId<ContentFilterRule>
  >;
  private getAllArticlesOperation: GetAllOperation<Article> =
    new GetAllOperation(this.dbConnection, "article");
  constructor(dbConnection: Db) {
    super(dbConnection, "contentFilterRule", {
      ruleId: {
        presence: true,
        type: "string",
      },
    });
    this.contentFilterActions = new ArticleContentFilterActions(dbConnection);
    this.findContentFilterByIdOperation = new FindByIdOperation(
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
      await this.findContentFilterByIdOperation.execute(ruleId);
    const articles = await this.getAllArticlesOperation.execute();
    for (const article of articles) {
      await this.contentFilterActions.filterArticleContent({ rule, article });
    }
  }
}
