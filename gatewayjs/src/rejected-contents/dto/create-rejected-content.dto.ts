import { ApiProperty } from "@nestjs/swagger";

export class CreateRejectedContentDto {
	@ApiProperty()
	content: string;
	@ApiProperty()
	articleId: string;
	@ApiProperty()
	rejectionRuleId: string;
}
