import { SchemaObject } from "@nestjs/swagger/dist/interfaces/open-api-spec.interface";
import { idSwaggerSchema } from "../../../generics/schemas/swagger/id.swagger.schema";
import { articleSwaggerSchema } from "../../../articles/schemas/swagger/article.swagger.schema";
import { crawlerSwaggerSchema } from "../../../crawlers/schemas/swagger/crawler.swagger.schema";

export const publicationSwaggerSchema: SchemaObject = {
	type: "object",
	properties: {
		id: idSwaggerSchema,
		name: { type: "string" },
		description: { type: "string" },
		url: { type: "string" },
		imageUrl: { type: "string" },
		crawlerId: idSwaggerSchema,
		articles: {
			type: "array",
			items: articleSwaggerSchema,
		},
		Crawler: crawlerSwaggerSchema,
	}
}