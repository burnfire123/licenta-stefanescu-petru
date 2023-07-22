import { WithId } from "mongodb";
import ValidationError from "../../models/errors/ValidationError";
import { Operation } from "./Operation";
import { User } from "../../models/User";

export default class CreateOperation<Entity, IOutput = Entity> extends Operation<Entity & { currentUser?: any }, IOutput> {
  async execute(data: Entity & { currentUser?: WithId<User> }): Promise<any> {
    const errors = this.validate(data);
    if (errors) {
      throw new ValidationError(this.entityName, "", errors);
    }
    const { insertedId } = await this.dbConnection.collection(this.entityName).insertOne({
      ...data, currentUser: undefined
    });
    return this.dbConnection.collection(this.entityName).findOne<IOutput>({
      _id: insertedId
    });
  }
}
