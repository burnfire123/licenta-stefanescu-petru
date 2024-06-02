import { SchemaObject } from "@nestjs/swagger/dist/interfaces/open-api-spec.interface";
import { idSwaggerSchema } from "../../../generics/schemas/swagger/id.swagger.schema";

export const userPasswordSwaggerSchema: SchemaObject = {
	type: "object",
	properties: {
		id: idSwaggerSchema,
		value: { type: "string" },
		active: { type: "boolean" },
		token: { type: "string" },
		userId: idSwaggerSchema,
	}
};