import FindByIdOperation from "./FindByIdOperation";
import { Operation } from "./Operation";
import { Db, ObjectId, WithId } from "mongodb";
import { EntityName } from "src/models/EntityName";
import IValidatorConstraints from "src/validator-constraints/validator-constraints.interface";
import { ConflictException } from "@nestjs/common";

export default class UpdateOperation<Entity> extends Operation<
  Partial<Entity> & { _id: ObjectId },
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
  async execute(
    data: Partial<Entity> & { _id: ObjectId },
  ): Promise<WithId<Entity>> {
    delete data["currentUser"];
    const errors = this.validate(data);
    const { _id } = data;
    if (errors) {
      throw new ConflictException({
        entity: this.entityName,
        errors,
      });
    }
    await this.findByIdOperation.execute(_id);
    await this.dbConnection.collection(this.entityName).updateOne(
      {
        _id,
      },
      {
        $set: data,
      },
    );
    const found = await this.findByIdOperation.execute(_id);
    return found;
  }
}
