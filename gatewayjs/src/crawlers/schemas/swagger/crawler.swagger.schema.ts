import { SchemaObject } from "@nestjs/swagger/dist/interfaces/open-api-spec.interface";
import { idSwaggerSchema } from "../../../generics/schemas/swagger/id.swagger.schema";

export const crawlerSwaggerSchema: SchemaObject = {
	type: "object",
	properties: {
		id: idSwaggerSchema,
		type: { type: "string" },
		active: { type: "boolean" },
		configs: { type: "object" },
		userId: idSwaggerSchema,
		User: { type: "object" },
		publications: {
			type: "object",
			items: { type: "object" },
		}
	}
};