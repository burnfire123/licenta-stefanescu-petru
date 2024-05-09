import { ContentFilterMatchAction } from "../entities/content-filter-match-action.entity";
import { ContentFilterType } from "../entities/content-filter-type.entity";

export class CreateContentFilterDto {
	name?: string;
	type: ContentFilterType;
	value: string;
	matchAction: ContentFilterMatchAction;
}
