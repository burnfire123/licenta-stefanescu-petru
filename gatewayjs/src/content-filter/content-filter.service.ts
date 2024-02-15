import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import ArticleContentFilterActions from "../article/ArticleContentFilterActions";
import CRUDService from "../business/crudservice/crudservice.service";
import { Article } from "../models/article";
import { ContentFilterRule, ContentFilterRuleDocument } from "../models/contentfilter";
import { ContentFilterRuleDTO, contentFilterRuleJoiSchema } from "../models/contentfilter/dto";
import { RejectedContent } from "../models/rejectedcontent";
import ApplyFilterOperation from "../operations/ContentFilter/ApplyFilterOperation";
import ApplyFiltersOperation from "../operations/ContentFilter/ApplyFiltersOperation";
import GetAllOperation from "../operations/GetAllOperation";
import { IContentFilterService } from "./content-filter.interface";

@Injectable()
export class ContentFilterService
  extends CRUDService<ContentFilterRule, ContentFilterRuleDocument, ContentFilterRuleDTO>
  implements IContentFilterService
{
  constructor(
    @InjectModel(ContentFilterRule.name)
    model: Model<ContentFilterRuleDocument>,
    @InjectModel(Article.name)
    private articleModel: Model<Article>,
    @InjectModel(RejectedContent.name)
    private rejectedContentModel: Model<RejectedContent>,
  ) {
    super(model, contentFilterRuleJoiSchema);
  }
  private applyFilterOperation: ApplyFilterOperation = new ApplyFilterOperation(
    this.articleModel,
    this.model,
    this.rejectedContentModel,
  );
  private applyFiltersOperation: ApplyFiltersOperation =
    new ApplyFiltersOperation(
      this.articleModel,
      this.model,
      this.rejectedContentModel,
    );
  private getAllArticlesOperation: GetAllOperation<Article> =
    new GetAllOperation(this.articleModel);
  private contentFilterActions: ArticleContentFilterActions =
    new ArticleContentFilterActions(
      this.articleModel,
      this.rejectedContentModel,
      this.model,
    );
  async applyFilter(data: { ruleId: string }): Promise<any> {
    return this.applyFilterOperation.execute(data);
  }
  async applyFilters(): Promise<any> {
    return this.applyFiltersOperation.execute();
  }

  async create(data: ContentFilterRuleDTO): Promise<ContentFilterRuleDocument> {
    await this.validateCreateData(data);
    const rule = await super.create(data);
    const articles = await this.getAllArticlesOperation.execute();
    for (const article of articles) {
      await this.contentFilterActions.filterArticleContent({
        rule,
        article,
      });
    }
    return this.findById(rule.id);
  }
}
