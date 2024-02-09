import { IsMongoId, IsNotEmpty, IsString } from "class-validator";

export class RejectedContentDTO {
	@IsString()
	@IsNotEmpty()
	content: string;
	@IsString()
	@IsMongoId()
	articleId: string;
	@IsString()
	@IsMongoId()
	rejectionRuleId: string;
}