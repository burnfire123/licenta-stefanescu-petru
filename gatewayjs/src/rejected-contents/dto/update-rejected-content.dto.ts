import { PartialType } from "@nestjs/mapped-types";
import { CreateRejectedContentDto } from "./create-rejected-content.dto";
import { ApiProperty } from "@nestjs/swagger";

export class UpdateRejectedContentDto extends PartialType(
	CreateRejectedContentDto,
) {
	@ApiProperty()
	articleId?: string;
	@ApiProperty()
	content?: string;
	@ApiProperty()
	rejectionRuleId?: string;
}
