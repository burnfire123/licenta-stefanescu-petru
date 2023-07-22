import _ from "lodash";
import NotFoundError from "../../models/errors/NotFoundError";
import { Operation } from "./Operation";
import { ObjectId } from "mongodb";

export default class FindByIdOperation<Entity> extends Operation<ObjectId, Entity> {
  async execute(data: ObjectId): Promise<Entity> {
    const results = await this.dbConnection.collection(this.entityName).findOne<Entity>({
      _id: data
    });
    if (!results) {
      throw new NotFoundError(this.entityName, { id: data });
    }
    return results;
  }
}
