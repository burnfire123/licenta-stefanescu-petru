import { ICreateService } from "./createservice.interface";
import { IDeleteService } from "./deleteservice.interface";
import { IFindByIdService } from "./findbyidservice.interface";
import { IGetAllService } from "./getallservice.interface";
import { IUpdateService } from "./updateservice.interface";


export interface ICRUDService<TEntity, TCreateDTO, TUpdateDTO>
  extends ICreateService<TEntity, TCreateDTO>,
    IUpdateService<TEntity, TUpdateDTO>,
    IGetAllService<TEntity>,
    IFindByIdService<TEntity>,
    IDeleteService<TEntity> {}
