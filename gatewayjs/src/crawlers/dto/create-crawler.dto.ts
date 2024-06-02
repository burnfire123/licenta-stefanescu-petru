import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { User } from "@prisma/client";

export class CreateCrawlerDto {
	@ApiProperty()
	type: string;
	@ApiPropertyOptional()
	active?: boolean;
	@ApiPropertyOptional()
	configs?: object;
	@ApiHideProperty()
	currentUser: User;
}
