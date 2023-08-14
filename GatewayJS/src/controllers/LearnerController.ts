import { WithId, ObjectId } from "mongodb";
import { EntityName } from "../models/EntityName";
import { Learner } from "../models/Learner";
import { ILearnerService } from "../services/LearnerService";
import { IAuthorizeLearnerInput } from "../services/operations/Learner/AuthorizeLearnerOperation";

export default class LearnerController implements ILearnerService {
	entityName: EntityName;
	create(data: Learner): Promise<WithId<Learner>> {
		throw new Error("Method not implemented.");
	}
	update(id: ObjectId, data: Learner): Promise<WithId<Learner>> {
		throw new Error("Method not implemented.");
	}
	getAll(): Promise<WithId<Learner>[]> {
		throw new Error("Method not implemented.");
	}
	findById(id: ObjectId): Promise<WithId<Learner>> {
		throw new Error("Method not implemented.");
	}
	delete(id: ObjectId): Promise<WithId<Learner>> {
		throw new Error("Method not implemented.");
	}
	service: ILearnerService;
	authorizeLearner(args: IAuthorizeLearnerInput): Promise<void> {
		return this.service.authorizeLearner(args);
	}

}