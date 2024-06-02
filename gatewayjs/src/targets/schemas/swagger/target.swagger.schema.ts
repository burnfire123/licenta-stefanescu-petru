import { SchemaObject } from "@nestjs/swagger/dist/interfaces/open-api-spec.interface";
import { idSwaggerSchema } from "../../../generics/schemas/swagger/id.swagger.schema";

export const targetSwaggerSchema: SchemaObject = {
	type: "object",
	properties: {
		id: idSwaggerSchema,
		name: { type: "string" },
		type: { type: "string" },
		data: { type: "object" },
		aliases: { type: "array", items: { type: "string" } },
	}
};