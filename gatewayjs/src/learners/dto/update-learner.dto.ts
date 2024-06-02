import { PartialType } from "@nestjs/mapped-types";
import { CreateLearnerDto } from "./create-learner.dto";
import { LearnerStatus } from "../entities/learner-status.entity";
import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { User } from "@prisma/client";

export class UpdateLearnerDto extends PartialType(CreateLearnerDto) {
	@ApiPropertyOptional()
	active?: boolean;
	@ApiPropertyOptional()
	configs?: object;
	@ApiProperty()
	status?: LearnerStatus;
	@ApiHideProperty()
	currentUser: User;
}
