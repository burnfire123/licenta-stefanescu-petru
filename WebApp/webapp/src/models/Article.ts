import { Publication } from "./Publication";
import { Id } from "./WithId";

export interface Article extends Id<string> {
	name: string;
	description?: string;
	content: string[];
	url: string;
	publication: Publication;
	// occurrences?: TargetOccurrence[];
	// trainingData?: TrainData[];
}

export interface ArticleDTO {
	name: string;
	description?: string;
	content: string[];
	url: string;
	publicationId: string;
}