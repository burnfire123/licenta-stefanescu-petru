import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { CreateArticleDto } from "../dto/create-article.dto";
import { UpdateArticleDto } from "../dto/update-article.dto";
import { Article, ArticleDocument } from "../entities/article.entity";
import { IArticlesRepository } from "./interfaces/article.repository.interface";
import { Document, Model, Types } from "mongoose";
import { MongoRepository } from "src/src/generics/repositories/mongorepository";

@Injectable()
export class ArticlesRepository extends MongoRepository<Article, ArticleDocument, CreateArticleDto, UpdateArticleDto> implements IArticlesRepository {
  constructor(
    @InjectModel(Article.name) articleModel: Model<Article>,
  ) {
    super(articleModel);
  }
  getEntityFromDocument(
    document: Document<unknown, {}, Article> &
      Article & { _id: Types.ObjectId },
  ): Article {
    return {
      name: document.name,
      id: document.id,
      content: document.content,
      publication: document.publication,
      rejectedContent: document.rejectedContent,
      trainingData: document.trainingData,
      url: document.url,
      description: document.description,
      occurrences: document.occurrences,
    };
  }
  async create(data: CreateArticleDto): Promise<Article> {
    const result = await this.model.create({
      content: data.content,
      description: data.description,
      name: data.name,
      publication: data.publicationId,
      url: data.url,
    });
    return this.getEntityFromDocument(result);
  }
  async update(id: string, data: UpdateArticleDto): Promise<Article> {
    const result = await this.model.findByIdAndUpdate(id, {
      $set: {
        content: data.content,
        description: data.description,
        name: data.name,
        publication: data.publicationId,
        url: data.url,
      },
    });
    return this.getEntityFromDocument(result);
  }
}
