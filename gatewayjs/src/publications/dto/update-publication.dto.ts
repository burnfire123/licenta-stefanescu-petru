import { PartialType } from "@nestjs/mapped-types";
import { CreatePublicationDto } from "./create-publication.dto";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class UpdatePublicationDto extends PartialType(CreatePublicationDto) {
	@ApiProperty()
	crawlerId?: string;
	@ApiPropertyOptional()
	description?: string;
	@ApiPropertyOptional()
	imageUrl?: string;
	@ApiProperty()
	name?: string;
	@ApiProperty()
	url?: string;
}
