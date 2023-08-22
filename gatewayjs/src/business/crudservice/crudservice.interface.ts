import { WithId } from "src/src/models/WithId";
import { EntityName } from "../../models/EntityName";

export interface ICreateService<Entity> {
  create(data: Entity): Promise<WithId<Entity>>;
}

export interface IGetAllService<Entity> {
  getAll(): Promise<WithId<Entity>[]>;
}

export interface IFindByIdService<Entity> {
  findById(id: string): Promise<WithId<Entity>>;
}

export interface IDeleteService<Entity> {
  delete(id: string): Promise<WithId<Entity>>;
}

export interface IUpdateService<Entity> {
  update(id: string, data: Entity): Promise<WithId<Entity>>;
}
export interface ICRUDService<T>
  extends ICreateService<T>,
    IUpdateService<T>,
    IGetAllService<T>,
    IFindByIdService<T>,
    IDeleteService<T> {
  entityName: EntityName;
}
