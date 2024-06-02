import { PartialType } from "@nestjs/mapped-types";
import { CreateCrawlerDto } from "./create-crawler.dto";
import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { User } from "@prisma/client";

export class UpdateCrawlerDto extends PartialType(CreateCrawlerDto) {
	@ApiPropertyOptional()
	active?: boolean;
	@ApiPropertyOptional()
	configs?: object;
	@ApiProperty()
	type?: string;
	@ApiHideProperty()
	currentUser: User;
}
