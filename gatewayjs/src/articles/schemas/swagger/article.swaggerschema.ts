import { SchemaObject } from "@nestjs/swagger/dist/interfaces/open-api-spec.interface";
import { idOpenApiSchema } from "../../../generics/openapischemas/id.openapischema";

export const articleOpenApiSchema: SchemaObject = {
	type: "object",
	properties: {
		id: idOpenApiSchema,
		name: { type: "string" },
		description: { type: "string" },
		content: { type: "array", items: { type: "string" } },
		url: { type: "string" },
		publicationId: idOpenApiSchema,
		Publication: { type: "object" }, //TODO
		rejectedContent: { type: "object" },
		trainingData: { type: "object" }
	}
};