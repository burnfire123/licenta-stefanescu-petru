import { WithId, ObjectId } from "mongodb";
import { EntityName } from "../../models/EntityName";

export interface ICreateService<Entity> {
  create(data: Entity): Promise<WithId<Entity>>;
}

export interface IGetAllService<Entity> {
  getAll(): Promise<WithId<Entity>[]>;
}

export interface IFindByIdService<Entity> {
  findById(id: ObjectId): Promise<WithId<Entity>>;
}

export interface IDeleteService<Entity> {
  delete(id: ObjectId): Promise<WithId<Entity>>;
}

export interface IUpdateService<Entity> {
  update(id: ObjectId, data: Entity): Promise<WithId<Entity>>;
}
export interface ICRUDService<T>
  extends ICreateService<T>,
    IUpdateService<T>,
    IGetAllService<T>,
    IFindByIdService<T>,
    IDeleteService<T> {
  entityName: EntityName;
}
