import { Collection, Db } from "mongodb";
import { WithId } from "src/src/models/WithId";
import { EntityName } from "../../models/EntityName";
import IValidatorConstraints from "../../models/IValidatorConstraints";
import CreateOperation from "../../operations/CreateOperation";
import DeleteOperation from "../../operations/DeleteOperation";
import FindByIdOperation from "../../operations/FindByIdOperation";
import GetAllOperation from "../../operations/GetAllOperation";
import UpdateOperation from "../../operations/UpdateOperation";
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
  update(id: string, data: Entity): Promise<WithId<Entity>> {
    return this.updateOperation.execute({ ...data, _id: id });
  }
  delete(id: string): Promise<WithId<Entity>> {
    return this.deleteOperation.execute(id);
  }
  findById(id: string): Promise<WithId<Entity>> {
    return this.findByIdOperation.execute(id);
  }
  getAll(): Promise<WithId<Entity>[]> {
    return this.getAllOperation.execute();
  }
}
