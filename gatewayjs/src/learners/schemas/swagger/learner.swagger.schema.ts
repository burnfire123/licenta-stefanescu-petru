import { SchemaObject } from "@nestjs/swagger/dist/interfaces/open-api-spec.interface";
import { idSwaggerSchema } from "../../../generics/schemas/swagger/id.swagger.schema";
import { userSwaggerSchema } from "../../../users/schemas/swagger/user.swagger.schema";

export const learnerSwaggerSchema: SchemaObject = {
	type: "object",
	properties: {
		id: idSwaggerSchema,
		active: { type: "boolean" },
		status: { type: "string", enum: ["offline", "idle", "waiting_train_data", "training", "finding_targets"] },
		configs: { type: "object" },
		userId: idSwaggerSchema,
		user: userSwaggerSchema,
	}
}