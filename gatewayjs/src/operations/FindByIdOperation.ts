import { Operation } from "./Operation";
import { Document, Model } from "mongoose";
import { NotFoundException } from "@nestjs/common";
import * as mongoose from "mongoose";

export default class FindByIdOperation<TEntity> extends Operation<string, mongoose.HydratedDocument<TEntity>> {
  constructor(private readonly model: Model<TEntity>) {
    super();
  }
  async execute(data: string): Promise<mongoose.HydratedDocument<TEntity>> {
    if (!data) {
      throw new NotFoundException({
        entity: this.model.collection.name,
        id: data,
      });
    }
    const result = await this.model.findById(data);
    if (!result) {
      throw new NotFoundException({
        entity: this.model.collection.name,
        id: data,
      });
    }
    return result;
  }
}
