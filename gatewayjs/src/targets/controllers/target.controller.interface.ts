import { ICRUDController } from "../../generics/controllers/crud.controller.interface";
import { CreateTargetDto } from "../dto/create-target.dto";
import { UpdateTargetDto } from "../dto/update-target.dto";
import { Target } from "../entities/target.entity";

export interface ITargetController extends ICRUDController<Target, CreateTargetDto, UpdateTargetDto> {

}