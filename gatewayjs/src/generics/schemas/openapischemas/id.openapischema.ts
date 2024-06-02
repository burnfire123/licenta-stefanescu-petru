import { SchemaObject } from "@nestjs/swagger/dist/interfaces/open-api-spec.interface";

export const idSwaggerSchema: SchemaObject = {
	type: "string",
	description: "Object's id, which is an uuid",
	example: "6102f665-4507-4a07-9467-d96563c2ee60"
}