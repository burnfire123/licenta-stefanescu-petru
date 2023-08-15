import { Db } from "mongodb";
import { Target } from "../models/Target";
import { CRUDService, ICRUDService } from "./CRUDService";
import CreateOperation from "./operations/CreateOperation";
import CreateTargetOperation from "./operations/Target/CreateOperation";
import UpdateOperation from "./operations/UpdateOperation";
import UpdateTargetOperation from "./operations/Target/UpdateOperation";
import DeleteOperation from "./operations/DeleteOperation";
import DeleteTargetOperation from "./operations/Target/DeleteOperation";
import EmitEventServiceDecorator from "./decorators/EmitEventServiceDecorator";
import { Injectable } from "@nestjs/common";

export interface ITargetService extends ICRUDService<Target> {

}

@Injectable()
export default class TargetService extends CRUDService<Target> implements ITargetService {
	constructor(dbConnection: Db) {
		super(dbConnection, "target", {
			name: {
				presence: true,
				type: "string"
			},
			type: {
				presence: true,
				type: "string",
				inclusion: ["party", "politician"]
			},
			data: {
				presence: true
			},
			aliases: {
				type: "array"
			},
			occurences: {
				type: "array"
			},
			relations: {
				type: "array",
				presence: true
			}
		});
	}
	protected createOperation: CreateOperation<Target, Target> = new CreateTargetOperation(this.dbConnection, this.entityName, this.constraints);
	protected updateOperation: UpdateOperation<Target> = new UpdateTargetOperation(this.dbConnection, this.entityName, this.constraints);
	protected deleteOperation: DeleteOperation<Target> = new DeleteTargetOperation(this.dbConnection, this.entityName);
}

@Injectable()
export class EventEmittingTargetService extends EmitEventServiceDecorator<Target> implements ITargetService {
	service: ITargetService;
}