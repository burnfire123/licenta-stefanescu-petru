import { ContentFilterRule, PrismaClient } from "@prisma/client";
import ValidationError from "../../../models/errors/ValidationError";
import ArticleContentFilterActions from "../../ArticleContentFilterActions";
import FindByIdOperation from "../FindByIdOperation";
import { Operation } from "../Operation";

interface IInput {
  ruleId: string;
}

export default class ApplyFilterOperation extends Operation<IInput, void> {
  private contentFilterActions: ArticleContentFilterActions;
  private findByIdOperation: FindByIdOperation<ContentFilterRule>;
  constructor(dbConnection: PrismaClient) {
    super(dbConnection, "contentFilterRule", {
      ruleId: {
        presence: true,
        type: "string",
      },
    });
    this.contentFilterActions = new ArticleContentFilterActions(dbConnection);
    this.findByIdOperation = new FindByIdOperation<ContentFilterRule>(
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
    const rule: ContentFilterRule = await this.findByIdOperation.execute(
      ruleId,
    );
    const articles = await this.dbConnection.article.findMany();
    for (const article of articles) {
      await this.contentFilterActions.filterArticleContent({ rule, article });
    }
  }
}
