import { Learner, LearnerDTO } from "../../models/Learner";
import { CRUDService } from "../CRUDService";
import { ICRUDService } from "../CRUDService/ICRUDService";

export interface ILearnerService extends ICRUDService<Learner, LearnerDTO> {

}

export class LearnerService extends CRUDService<Learner, LearnerDTO> implements ILearnerService {
	constructor() {
		super("learner");
	}
}

export default new LearnerService();