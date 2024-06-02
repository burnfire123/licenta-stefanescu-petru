import { PartialType } from "@nestjs/mapped-types";
import { CreateLearnerDto } from "./create-learner.dto";
import { LearnerStatus } from "../entities/learner-status.entity";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class UpdateLearnerDto extends PartialType(CreateLearnerDto) {
	@ApiPropertyOptional()
	active?: boolean;
	@ApiPropertyOptional()
	configs?: object;
	@ApiProperty()
	userId?: string;
	@ApiProperty()
	status?: LearnerStatus;
}
