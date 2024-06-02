import { ApiProperty } from "@nestjs/swagger";

export class AuthorizeLearnerDto {
	@ApiProperty()
	learnerId: string;
	@ApiProperty()
	token: string;
}