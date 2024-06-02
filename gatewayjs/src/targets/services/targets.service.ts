import { Inject, Injectable } from "@nestjs/common";
import CRUDService from "../../generics/services/crud.service";
import { CreateTargetDto } from "../dto/create-target.dto";
import { targetJoiSchema } from "../schemas/joi/target.joi.schema";
import { UpdateTargetDto } from "../dto/update-target.dto";
import { Target } from "../entities/target.entity";
import { CreateTargetOperation } from "../operations/create-target.operation";
import FindTargetCyclicDependenciesOperation from "../../target-relations/operations/find-target-cyclic-dependency.operation";
import { UpdateTargetOperation } from "../operations/update-target.operation";
import { ITargetRepository } from "../repositories/interfaces/target.repository.interface";
import { TargetRepository } from "../repositories/target.repository";
import { ITargetService } from "./target.service.interface";

@Injectable()
export class TargetService
	extends CRUDService<Target, CreateTargetDto, UpdateTargetDto>
	implements ITargetService {
	constructor(
		@Inject(TargetRepository) targetRepository: ITargetRepository
	) {
		super(targetRepository, targetJoiSchema);
		this.createOperation = new CreateTargetOperation(targetRepository, targetJoiSchema);
		this.updateOperation = new UpdateTargetOperation(targetRepository, targetJoiSchema);
	}
}
