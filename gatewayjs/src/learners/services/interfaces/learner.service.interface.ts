import { ICRUDService } from "../../../generics/services/interfaces/crudservice.interface";
import { WithCurrentUser } from "../../../users/entities/with-current-user.entity";
import { AuthorizeLearnerDto } from "../../dto/authorize-learner/authorize-learner.dto";
import { CreateLearnerDto } from "../../dto/create-learner.dto";
import { UpdateLearnerDto } from "../../dto/update-learner.dto";
import { Learner } from "../../entities/learner.entity";

export interface ILearnerService
	extends ICRUDService<Learner, WithCurrentUser<CreateLearnerDto>, WithCurrentUser<UpdateLearnerDto>> {
	authorizeLearner(
		args: AuthorizeLearnerDto,
	): Promise<void>;
}
