import FindByIdOperation from "./FindByIdOperation";
import { Operation } from "./Operation";
import { Db, ObjectId } from "mongodb";
import { ConflictException } from "@nestjs/common";
import { EntityName } from "../models/EntityName";
import IValidatorConstraints from "../models/IValidatorConstraints";
import { WithId } from "../models/WithId";

export default class UpdateOperation<Entity> extends Operation<
  WithId<Partial<Entity>>,
  WithId<Entity>
> {
  protected findByIdOperation: FindByIdOperation<Entity>;
  constructor(
    dbConnection: Db,
    entityName: EntityName,
    constraints: IValidatorConstraints,
  ) {
    super(dbConnection, entityName, constraints);
    this.findByIdOperation = new FindByIdOperation(
      dbConnection,
      entityName,
      constraints,
    );
  }
  async execute(data: WithId<Partial<Entity>>): Promise<WithId<Entity>> {
    delete data["currentUser"];
    const errors = this.validate(data);
    const { _id } = data;
    delete data["_id"];
    if (errors) {
      throw new ConflictException({
        entity: this.entityName,
        errors,
      });
    }
    await this.findByIdOperation.execute(_id);
    await this.dbConnection.collection(this.entityName).updateOne(
      {
        _id: new ObjectId(_id),
      },
      {
        $set: data,
      },
    );
    const found = await this.findByIdOperation.execute(_id);
    return found;
  }
}
