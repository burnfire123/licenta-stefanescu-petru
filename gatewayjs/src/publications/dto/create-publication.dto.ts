import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreatePublicationDto {
	@ApiProperty()
	name: string;
	@ApiPropertyOptional()
	description?: string;
	@ApiProperty()
	url: string;
	@ApiPropertyOptional()
	imageUrl?: string;
	@ApiProperty()
	crawlerId: string;
}
