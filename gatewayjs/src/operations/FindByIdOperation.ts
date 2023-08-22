import { Operation } from "./Operation";
import { ObjectId } from "mongodb";
import { NotFoundException } from "@nestjs/common";
import { WithId } from "../models/WithId";

export default class FindByIdOperation<Entity> extends Operation<
  string,
  WithId<Entity>
> {
  async execute(data: string): Promise<WithId<Entity>> {
    const _id = new ObjectId(data);
    const results = await this.dbConnection
      .collection(this.entityName)
      .findOne<WithId<Entity>>({
        _id,
      });
    if (!results) {
      throw new NotFoundException({
        entity: this.entityName,
        id: data,
      });
    }
    return results;
  }
}
