import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { ContentFilterMatchAction } from "../entities/content-filter-match-action.entity";
import { ContentFilterType } from "../entities/content-filter-type.entity";

export class CreateContentFilterDto {
	@ApiPropertyOptional()
	name?: string;
	@ApiProperty()
	type: ContentFilterType;
	@ApiProperty()
	value: string;
	@ApiProperty()
	matchAction: ContentFilterMatchAction;
}
