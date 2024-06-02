import { PartialType } from "@nestjs/mapped-types";
import { CreateContentFilterDto } from "./create-content-filter.dto";
import { ContentFilterMatchAction } from "../entities/content-filter-match-action.entity";
import { ContentFilterType } from "../entities/content-filter-type.entity";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class UpdateContentFilterDto extends PartialType(
	CreateContentFilterDto,
) {
	@ApiPropertyOptional()
	usageCounter?: number;
	@ApiPropertyOptional()
	name?: string;
	@ApiProperty()
	value?: string;
	@ApiProperty()
	matchAction?: ContentFilterMatchAction;
	@ApiProperty()
	type?: ContentFilterType;
}
