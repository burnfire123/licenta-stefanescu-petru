import { Operation } from "./Operation";
import { WithId } from "mongodb";
import ValidationError from "src/models/errors/ValidationError";

export default class CreateOperation<
  Entity,
  IOutput = Entity,
> extends Operation<Entity, WithId<IOutput>> {
  async execute(data: Partial<Entity>): Promise<WithId<IOutput>> {
    delete data["currentUser"];
    const errors = this.validate(data);
    if (errors) {
      throw new ValidationError(this.entityName, "", errors);
    }
    const { insertedId } = await this.dbConnection
      .collection(this.entityName)
      .insertOne({
        ...data,
      });
    return this.dbConnection
      .collection(this.entityName)
      .findOne<WithId<IOutput>>({
        _id: insertedId,
      });
  }
}
