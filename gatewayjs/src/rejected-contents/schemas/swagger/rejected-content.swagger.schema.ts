import { SchemaObject } from "@nestjs/swagger/dist/interfaces/open-api-spec.interface";
import { idSwaggerSchema } from "../../../generics/schemas/swagger/id.swagger.schema";

export const rejectedContentSwaggerSchema: SchemaObject = {
	type: "object",
	properties: {
		id: idSwaggerSchema,
		content: { type: "string" },
		contentFilterId: idSwaggerSchema,
		articleId: idSwaggerSchema,
	}
}