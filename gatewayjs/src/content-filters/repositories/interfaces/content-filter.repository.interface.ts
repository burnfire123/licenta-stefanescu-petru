import { ICRUDRepository } from "src/src/generics/repositories/interfaces/crudrepository.interface";
import { CreateContentFilterDto } from "../../dto/create-content-filter.dto";
import { UpdateContentFilterDto } from "../../dto/update-content-filter.dto";
import {
  ContentFilter,
} from "../../entities/content-filter.entity";

export interface IContentFilterRepository
  extends ICRUDRepository<
    ContentFilter,
    CreateContentFilterDto,
    UpdateContentFilterDto
  > { }
