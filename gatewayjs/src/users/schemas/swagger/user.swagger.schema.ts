import { SchemaObject } from "@nestjs/swagger/dist/interfaces/open-api-spec.interface";
import { idSwaggerSchema } from "../../../generics/schemas/swagger/id.swagger.schema";
import { learnerSwaggerSchema } from "../../../learners/schemas/swagger/learner.swagger.schema";
import { userPasswordSwaggerSchema } from "./user-password.swagger.schema";

export const userSwaggerSchema: SchemaObject = {
	type: "object",
	properties: {
		id: idSwaggerSchema,
		firstName: { type: "string" },
		lastName: { type: "string" },
		username: { type: "string" },
		status: { type: "string", enum: ["active", "disabled"] },
		learners: {
			type: "array",
			items: learnerSwaggerSchema,
		},
		passwords: {
			type: "array",
			items: userPasswordSwaggerSchema,
		}
	}
}