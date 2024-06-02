import { PartialType } from "@nestjs/mapped-types";
import { CreateCrawlerDto } from "./create-crawler.dto";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class UpdateCrawlerDto extends PartialType(CreateCrawlerDto) {
	@ApiPropertyOptional()
	active?: boolean;
	@ApiPropertyOptional()
	configs?: object;
	@ApiProperty()
	type?: string;
}
