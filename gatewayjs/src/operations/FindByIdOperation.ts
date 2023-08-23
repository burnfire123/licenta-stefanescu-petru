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
    const dbResults = await this.dbConnection
      .collection(this.entityName)
      .findOne<Entity>({
        _id,
      });
    if (!dbResults) {
      throw new NotFoundException({
        entity: this.entityName,
        id: data,
      });
    }
    const results = {
      ...dbResults,
      _id: data,
    };
    return results;
  }
}
