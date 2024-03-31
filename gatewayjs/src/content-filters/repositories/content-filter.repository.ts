import { InjectModel } from "@nestjs/mongoose";
import { CreateContentFilterDto } from "../dto/create-content-filter.dto";
import { UpdateContentFilterDto } from "../dto/update-content-filter.dto";
import { ContentFilter, ContentFilterDocument } from "../entities/content-filter.entity";
import { IContentFilterRepository } from "./interfaces/content-filter.repository.interface";
import { Document, Model, Types } from "mongoose";
import { MongoRepository } from "../../generics/repositories/mongorepository";

export class ContentFilterRepository extends MongoRepository<ContentFilter, ContentFilterDocument, CreateContentFilterDto, UpdateContentFilterDto> implements IContentFilterRepository {
  constructor(
    @InjectModel(ContentFilter.name)
    contentFilterModel: Model<ContentFilter>,
  ) {
    super(contentFilterModel);
  }
  getEntityFromDocument(
    document: Document<unknown, {}, ContentFilter> &
      ContentFilter & { _id: Types.ObjectId },
  ): ContentFilter {
    return {
      id: document.id,
      matchAction: document.matchAction,
      rejectedContent: document.rejectedContent,
      type: document.type,
      value: document.value,
      name: document.name,
    };
  }

  async create(data: CreateContentFilterDto): Promise<ContentFilter> {
    return super.create({
      matchAction: data.matchAction,
      name: data.name,
      type: data.type,
      value: data.value,
    });
  }
  async update(
    id: string,
    data: UpdateContentFilterDto,
  ): Promise<ContentFilter> {
    return super.update(id, {
      matchAction: data.matchAction,
      name: data.name,
      type: data.type,
      value: data.value,
    });
  }
}
