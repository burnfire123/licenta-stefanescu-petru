import { Db } from "mongodb";
import { Learner } from "../models/Learner";
import { CRUDService, ICRUDService } from "./CRUDService";
import CreateOperation from "./operations/CreateOperation";
import CreateLearnerOperation from "./operations/Learner/CreateOperation";
import UpdateLearnerOperation from "./operations/Learner/UpdateOperation";
import UpdateOperation from "./operations/UpdateOperation";
import AuthorizeLearnerOperation, { IAuthorizeLearnerInput, IAuthorizeLearnerOutput } from "./operations/Learner/AuthorizeLearnerOperation";
import EmitEventServiceDecorator from "./decorators/EmitEventServiceDecorator";
import { Injectable } from "@nestjs/common";

export interface ILearnerService extends ICRUDService<Learner> {
	authorizeLearner(args: IAuthorizeLearnerInput): Promise<IAuthorizeLearnerOutput>;
}

@Injectable()
export class LearnerService extends CRUDService<Learner>
	implements ILearnerService {
	constructor(dbConnection: Db) {
		super(dbConnection, "learner", {
			userId: {
				presence: true
			},
			active: {
				presence: true,
				type: "boolean"
			},
			configs: {
				presence: true,
				type: "array"
			}
		});
	}
	authorizeLearner(args: IAuthorizeLearnerInput): Promise<IAuthorizeLearnerOutput> {
		return this.authorizeLearnerOperation.execute(args);
	}
	protected createOperation: CreateOperation<Learner, Learner> = new CreateLearnerOperation(this.dbConnection, this.entityName, this.constraints);
	protected updateOperation: UpdateOperation<Learner> = new UpdateLearnerOperation(this.dbConnection, this.entityName, this.constraints);
	private authorizeLearnerOperation: AuthorizeLearnerOperation = new AuthorizeLearnerOperation(this.dbConnection, this.entityName);
}

export class EventEmittingLearnerService extends EmitEventServiceDecorator<Learner> implements ILearnerService {
	service: ILearnerService;
	authorizeLearner(args: IAuthorizeLearnerInput): Promise<void> {
		return this.service.authorizeLearner(args);
	}

}