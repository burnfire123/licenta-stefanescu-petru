export class CreateArticleDto {
	name: string;
	description?: string;
	url: string;
	content: string[];
	publicationId: string;
}
