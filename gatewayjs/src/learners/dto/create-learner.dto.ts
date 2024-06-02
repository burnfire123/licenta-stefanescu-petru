import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { LearnerStatus } from "../entities/learner-status.entity";

export class CreateLearnerDto {
	@ApiPropertyOptional()
	active?: boolean;
	@ApiProperty()
	userId: string;
	@ApiPropertyOptional()
	status?: LearnerStatus;
	@ApiPropertyOptional()
	configs?: object;
}
