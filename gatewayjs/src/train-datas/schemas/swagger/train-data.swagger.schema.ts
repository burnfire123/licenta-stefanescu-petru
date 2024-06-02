import { SchemaObject } from "@nestjs/swagger/dist/interfaces/open-api-spec.interface";
import { articleSwaggerSchema } from "../../../articles/schemas/swagger/article.swagger.schema";
import { idSwaggerSchema } from "../../../generics/schemas/swagger/id.swagger.schema";

export const trainDataSwaggerSchema: SchemaObject = {
	type: "object",
	properties: {
		id: idSwaggerSchema,
		paragraph: { type: "string" },
		labels: { type: "object" },
		articleId: idSwaggerSchema,
		sourceArticle: articleSwaggerSchema,
	}
}