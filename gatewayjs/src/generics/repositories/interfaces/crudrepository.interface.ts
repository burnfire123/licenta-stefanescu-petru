import { Entity } from "../../domain/entity.interface";
import { ICreateRepository } from "./createrepository.interface";
import { IDeleteRepository } from "./deleterepository.interface";
import { IFindByIdRepository } from "./findbyidrepository.interface";
import { IGetAllRepository } from "./getallrepository.interface";
import { IUpdateRepository } from "./updaterepository.interface";

export interface ICRUDRepository<
  TEntity extends Entity,
  TEntityCreateDTO,
  TEntityUpdateDTO,
> extends ICreateRepository<TEntityCreateDTO, TEntity>,
    IUpdateRepository<TEntityUpdateDTO, TEntity>,
    IFindByIdRepository<TEntity>,
    IGetAllRepository<TEntity>,
    IDeleteRepository<TEntity> {}
