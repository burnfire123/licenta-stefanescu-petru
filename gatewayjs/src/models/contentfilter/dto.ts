import { IsEnum, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { ContentFilterRuleMatchAction, ContentFilterRuleType } from ".";

export class ContentFilterRuleDTO {
	@IsString()
	@IsOptional()
	@IsNotEmpty()
	name?: string;
	@IsString()
	@IsEnum(ContentFilterRuleType)
	@IsNotEmpty()
	type: ContentFilterRuleType;
	@IsString()
	@IsNotEmpty()
	value: string;
	@IsString()
	@IsNotEmpty()
	@IsEnum(ContentFilterRuleMatchAction)
	matchAction: ContentFilterRuleMatchAction;
}