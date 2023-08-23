import { Operation } from "./Operation";
import { ConflictException } from "@nestjs/common";
import { WithId } from "../models/WithId";

export default class CreateOperation<
  Entity,
  IOutput = Entity,
> extends Operation<Entity, WithId<IOutput>> {
  async execute(data: Partial<Entity>): Promise<WithId<IOutput>> {
    delete data["currentUser"];
    const errors = this.validate(data);
    if (errors) {
      throw new ConflictException({
        entity: this.entityName,
        errors,
      });
    }
    const { insertedId } = await this.dbConnection
      .collection(this.entityName)
      .insertOne({
        ...data,
      });
    const dbResult = await this.dbConnection
      .collection(this.entityName)
      .findOne<WithId<IOutput>>({
        _id: insertedId,
      });
    return {
      ...dbResult,
      _id: insertedId.toString(),
    };
  }
}
