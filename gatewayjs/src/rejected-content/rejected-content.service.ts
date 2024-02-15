import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import CRUDService from "../business/crudservice/crudservice.service";
import { Article } from "../models/article";
import { RejectedContent, RejectedContentDocument } from "../models/rejectedcontent";
import { RejectedContentDTO, rejectedContentJoiSchema } from "../models/rejectedcontent/dto";
import RevertRejectedContentOperation from "../operations/RejectedContent/RevertRejectedContentOperation";
import { IRejectedContentService } from "./rejected-content.interface";

@Injectable()
export class RejectedContentService
  extends CRUDService<RejectedContent, RejectedContentDocument, RejectedContentDTO>
  implements IRejectedContentService
{
  async revertRejectedContent(id: string): Promise<RejectedContentDocument> {
    return this.revertRejectedContentOperation.execute(id);
  }
  private revertRejectedContentOperation: RevertRejectedContentOperation =
    new RevertRejectedContentOperation(this.model, this.articleModel);
  constructor(
    @InjectModel(RejectedContent.name)
    rejectedContentModel: Model<RejectedContentDocument>,
    @InjectModel(Article.name)
    private articleModel: Model<Article>,
  ) {
    super(rejectedContentModel, rejectedContentJoiSchema);
  }
}
