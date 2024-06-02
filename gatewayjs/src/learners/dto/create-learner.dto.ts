import { LearnerStatus } from "../entities/learner-status.entity";

export class CreateLearnerDto {
	active?: boolean;
	userId: string;
	status?: LearnerStatus;
	configs?: object;
}
