import { ConflictException, Inject, Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { EventEmitter } from "stream";
import CRUDService from "../business/crudservice/crudservice.service";
import EmitEventServiceDecorator from "../business/decorators/EmitEventServiceDecorator";
import { Article } from "../models/article";
import { TrainData, TrainDataDocument } from "../models/traindata";
import { TrainDataDTO, trainDataJoiSchema } from "../models/traindata/dto";
import FindByIdOperation from "../operations/FindByIdOperation";
import { ITrainDataService } from "./train-data.interface";

@Injectable()
export class TrainDataService
  extends CRUDService<TrainData, TrainDataDocument, TrainDataDTO>
  implements ITrainDataService
{
  private findArticleByIdOperation: FindByIdOperation<Article> =
    new FindByIdOperation(this.articleModel);
  constructor(
    @InjectModel(TrainData.name) trainDataModel: Model<TrainDataDocument>,
    @InjectModel(Article.name) private readonly articleModel: Model<Article>,
  ) {
    super(trainDataModel, trainDataJoiSchema);
  }
  private paragraphExistsInArticle(
    paragraph: string,
    article: Article,
  ): boolean {
    const { content } = article;
    return !!content.find((p) => p === paragraph);
  }
  async create(data: TrainDataDTO): Promise<TrainDataDocument> {
    const sourceArticle = await this.findArticleByIdOperation.execute(
      data.articleId,
    );
    if (!this.paragraphExistsInArticle(data.paragraph, sourceArticle)) {
      throw new ConflictException({
        error: "Paragraph doesn't exist in provided article",
        articleId: sourceArticle.id,
        paragraph: data.paragraph,
      });
    }
    return this.createInternal({
      ...data,
      sourceArticle,
    });
  }
  async update(id: string, data: TrainDataDTO): Promise<TrainDataDocument> {
    const sourceArticle = await this.findArticleByIdOperation.execute(
      data.articleId,
    );
    if (!this.paragraphExistsInArticle(data.paragraph, sourceArticle)) {
      throw new ConflictException({
        error: "Paragraph doesn't exist in provided article",
        articleId: sourceArticle.id,
        paragraph: data.paragraph,
      });
    }
    return this.updateInternal(id, {
      ...data,
      sourceArticle,
    })
  }
}

@Injectable()
export class EventEmittingTrainDataService
  extends EmitEventServiceDecorator<TrainData, TrainDataDocument, TrainDataDTO>
  implements ITrainDataService
{
  service: ITrainDataService;
  constructor(
    @Inject(TrainDataService) service: ITrainDataService,
    @Inject("learnerEventEmitter") eventEmitter: EventEmitter,
  ) {
    super(service, eventEmitter, TrainData.name);
  }
}
