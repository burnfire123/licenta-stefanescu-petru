import { SchemaObject } from "@nestjs/swagger/dist/interfaces/open-api-spec.interface";
import { idSwaggerSchema } from "../../../generics/schemas/swagger/id.swagger.schema";
import { trainDataSwaggerSchema } from "../../../train-datas/schemas/swagger/train-data.swagger.schema";
import { rejectedContentSwaggerSchema } from "../../../rejected-contents/schemas/swagger/rejected-content.swagger.schema";
import { publicationSwaggerSchema } from "../../../publications/schemas/swagger/publication.swagger.schema";

export const articleSwaggerSchema: SchemaObject = {
	type: "object",
	properties: {
		id: idSwaggerSchema,
		name: { type: "string" },
		description: { type: "string" },
		content: { type: "array", items: { type: "string" } },
		url: { type: "string" },
		publicationId: idSwaggerSchema,
		Publication: publicationSwaggerSchema,
		rejectedContent: rejectedContentSwaggerSchema,
		trainingData: trainDataSwaggerSchema,
	}
};