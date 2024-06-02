import { ApiProperty } from "@nestjs/swagger";

export class ApplyFilterDto {
	@ApiProperty()
	ruleId: string;
}