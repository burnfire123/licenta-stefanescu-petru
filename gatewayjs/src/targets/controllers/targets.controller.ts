import { Controller, Inject } from "@nestjs/common";
import { CRUDController } from "../../generics/controllers/crud.controller";
import { CreateTargetDto } from "../dto/create-target.dto";
import { UpdateTargetDto } from "../dto/update-target.dto";
import { Target } from "../entities/target.entity";
import { EventEmittingTargetService } from "../services/event-emitting.target.service";
import { ITargetService } from "../services/target.service.interface";
import { ITargetController } from "./target.controller.interface";

@Controller("target")
export class TargetsController extends CRUDController<Target, CreateTargetDto, UpdateTargetDto> implements ITargetController {
	constructor(
		@Inject(EventEmittingTargetService) targetsService: ITargetService
	) {
		super(targetsService);
	}
}
