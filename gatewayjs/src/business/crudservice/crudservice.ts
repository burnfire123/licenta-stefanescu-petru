import { Collection, Db, WithId, ObjectId } from "mongodb";
import { EntityName } from "src/models/EntityName";
import CreateOperation from "src/operations/CreateOperation";
import DeleteOperation from "src/operations/DeleteOperation";
import FindByIdOperation from "src/operations/FindByIdOperation";
import GetAllOperation from "src/operations/GetAllOperation";
import UpdateOperation from "src/operations/UpdateOperation";
import IValidatorConstraints from "src/validator-constraints/validator-constraints.interface";
import { ICRUDService } from "./crudservice.interface";

export abstract class CRUDService<Entity> implements ICRUDService<Entity> {
  protected createOperation: CreateOperation<Entity> =
    new CreateOperation<Entity>(
      this.dbConnection,
      this.entityName,
      this.constraints,
    );
  protected updateOperation: UpdateOperation<Entity> =
    new UpdateOperation<Entity>(
      this.dbConnection,
      this.entityName,
      this.constraints,
    );
  protected findByIdOperation: FindByIdOperation<Entity> =
    new FindByIdOperation(this.dbConnection, this.entityName, this.constraints);
  protected getAllOperation: GetAllOperation<Entity> =
    new GetAllOperation<Entity>(
      this.dbConnection,
      this.entityName,
      this.constraints,
    );
  protected deleteOperation: DeleteOperation<Entity> =
    new DeleteOperation<Entity>(this.dbConnection, this.entityName);
  protected collection: Collection;
  constructor(
    protected dbConnection: Db,
    public entityName: EntityName,
    protected constraints: IValidatorConstraints,
  ) {}
  create(data: Entity): Promise<WithId<Entity>> {
    return this.createOperation.execute(data);
  }
  update(id: ObjectId, data: Entity): Promise<WithId<Entity>> {
    return this.updateOperation.execute({ ...data, _id: id });
  }
  delete(id: ObjectId): Promise<WithId<Entity>> {
    return this.deleteOperation.execute(id);
  }
  findById(id: ObjectId): Promise<WithId<Entity>> {
    return this.findByIdOperation.execute(id);
  }
  getAll(): Promise<WithId<Entity>[]> {
    return this.getAllOperation.execute();
  }
}
