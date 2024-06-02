import { SchemaObject } from "@nestjs/swagger/dist/interfaces/open-api-spec.interface";
import { idSwaggerSchema } from "../../../generics/schemas/openapischemas/id.openapischema";

export const articleSwaggerSchema: SchemaObject = {
	type: "object",
	properties: {
		id: idSwaggerSchema,
		name: { type: "string" },
		description: { type: "string" },
		content: { type: "array", items: { type: "string" } },
		url: { type: "string" },
		publicationId: idSwaggerSchema,
		Publication: { type: "object" }, //TODO
		rejectedContent: { type: "object" },
		trainingData: { type: "object" }
	}
};