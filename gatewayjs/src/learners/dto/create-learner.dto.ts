import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { LearnerStatus } from "../entities/learner-status.entity";
import { User } from "@prisma/client";

export class CreateLearnerDto {
	@ApiPropertyOptional()
	active?: boolean;
	@ApiPropertyOptional()
	status?: LearnerStatus;
	@ApiPropertyOptional()
	configs?: object;
	@ApiHideProperty()
	currentUser: User;
}
