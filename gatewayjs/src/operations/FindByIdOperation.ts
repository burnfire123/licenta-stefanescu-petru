import { Operation } from "./Operation";
import { Document, Model } from "mongoose";
import { NotFoundException } from "@nestjs/common";

export default class FindByIdOperation<
  Entity extends Document,
> extends Operation<string, Entity> {
  constructor(private readonly model: Model<Entity>) {
    super();
  }
  async execute(data: string): Promise<Entity> {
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
