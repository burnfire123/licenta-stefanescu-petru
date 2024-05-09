import { ICRUDService } from "../../generics/services/interfaces/crudservice.interface";
import { CreateTargetDto } from "../dto/create-target.dto";
import { UpdateTargetDto } from "../dto/update-target.dto";
import { Target } from "../entities/target.entity";

export interface ITargetService
	extends ICRUDService<Target, CreateTargetDto, UpdateTargetDto> { }