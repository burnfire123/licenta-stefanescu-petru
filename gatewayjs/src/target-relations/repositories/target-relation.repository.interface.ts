import { TargetRelation } from "@prisma/client";
import { ICRUDRepository } from "src/src/generics/repositories/interfaces/crudrepository.interface";
import { CreateTargetRelationDto } from "../dto/create-target-relation.dto";
import { UpdateTargetRelationDto } from "../dto/update-target-relation.dto";

export interface ITargetRelationRepository extends ICRUDRepository<TargetRelation, CreateTargetRelationDto, UpdateTargetRelationDto> {
	getTargetRelationsByTargetId(targetId: string): Promise<TargetRelation[]>;
}