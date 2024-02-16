import { Publication } from "./Publication";

export interface Article {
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