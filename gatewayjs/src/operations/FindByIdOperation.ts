import { Operation } from "./Operation";
import { Document, Model } from "mongoose";
import { NotFoundException } from "@nestjs/common";

export default class FindByIdOperation<
  Entity extends Document,
> extends Operation<string, Entity> {
  constructor(
    private readonly model: Model<Entity>,
    private readonly fieldsToPopulate: string[] = [],
  ) {
    super();
  }
  async execute(data: string): Promise<Entity> {
    const result = await this.model.findById(
      data,
      {},
      {
        populate: this.fieldsToPopulate,
      },
    );
    if (!result) {
      throw new NotFoundException({
        entity: this.model.name,
        id: data,
      });
    }
    return result;
  }
}
