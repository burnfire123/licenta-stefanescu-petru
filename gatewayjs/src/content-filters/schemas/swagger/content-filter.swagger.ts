import { SchemaObject } from "@nestjs/swagger/dist/interfaces/open-api-spec.interface";
import { idSwaggerSchema } from "../../../generics/schemas/swagger/id.swagger.schema";

export const contentFilterSwaggerSchema: SchemaObject = {
	type: "object",
	properties: {
		id: idSwaggerSchema,
		name: { type: "string" },
		type: { type: "string", enum: ["exact", "regex"] },
		value: { type: "string" },
		matchAction: { type: "string", enum: ["delete", "reject"] },
		usageCounter: { type: "number" },
		rejectedContent: { type: "object" }, //TODO
	}
};