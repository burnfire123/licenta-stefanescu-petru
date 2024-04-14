import { ICRUDRepository } from "../../../generics/repositories/interfaces/crudrepository.interface";
import { CreateTargetDto } from "../../dto/create-target.dto";
import { UpdateTargetDto } from "../../dto/update-target.dto";
import { TargetRelation } from "../../entities/target-relation.entity";
import { Target } from "../../entities/target.entity";

export interface ITargetRepository
	extends ICRUDRepository<Target, CreateTargetDto, UpdateTargetDto> {
	getTargetRelations(targetId: string): Promise<TargetRelation[]>;
}
