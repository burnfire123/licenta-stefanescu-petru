import { IsMongoId, IsNotEmpty, IsOptional, IsString, IsUrl } from "class-validator";

export class PublicationDTO {
	@IsString()
	@IsNotEmpty()
	name: string;
	@IsString()
	@IsOptional()
	description?: string;
	@IsString()
	@IsUrl()
	url: string;
	@IsString()
	@IsMongoId()
	crawlerId: string;
}