import { SchemaObject } from "@nestjs/swagger/dist/interfaces/open-api-spec.interface";
import { articleSwaggerSchema } from "./article.swagger.schema";

export const articleWithSentencesCountSwaggerSchema: SchemaObject = {
	...articleSwaggerSchema,
};
articleWithSentencesCountSwaggerSchema.properties.sentencesCount = { type: "number" };