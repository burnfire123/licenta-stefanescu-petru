import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import CRUDService from "../business/crudservice/crudservice.service";
import { Article } from "../models/Article";
import { RejectedContent } from "../models/ContentFilter";
import RevertRejectedContentOperation from "../operations/RejectedContent/RevertRejectedContentOperation";
import { IRejectedContentService } from "./rejected-content.interface";

@Injectable()
export class RejectedContentService
  extends CRUDService<RejectedContent>
  implements IRejectedContentService
{
  async revertRejectedContent(id: string): Promise<RejectedContent> {
    return this.revertRejectedContentOperation.execute(id);
  }
  private revertRejectedContentOperation: RevertRejectedContentOperation =
    new RevertRejectedContentOperation(this.model, this.articleModel);
  constructor(
    @InjectModel(RejectedContent.name)
    rejectedContentModel: Model<RejectedContent>,
    @InjectModel(Article.name)
    private articleModel: Model<Article>,
  ) {
    super(rejectedContentModel);
  }
}
