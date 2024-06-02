import { Entity } from "../domain/entity.interface";
import { ICreateCRUDController } from "./create.crud.controller.interface";
import { IDeleteCRUDController } from "./delete.crud.controller.interface";
import { IFindByIdCRUDController } from "./find-by-id.crud.controller.interface";
import { IGetAllCRUDController } from "./get-all.crud.controller.interface";
import { IUpdateCRUDController } from "./update.crud.controller.interface";

export interface ICRUDController<
	TEntity extends Entity,
	TCreateEntityDto,
	TUpdateEntityDto
> extends ICreateCRUDController<TEntity, TCreateEntityDto>, IUpdateCRUDController<TEntity, TUpdateEntityDto>, IDeleteCRUDController<TEntity>, IFindByIdCRUDController<TEntity>, IGetAllCRUDController<TEntity> {
}
